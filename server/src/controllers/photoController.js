const Photo = require("../models/Photo");
const User = require("../models/User");

async function getPhotos(request, response, next) {
  try {
    const photos = await Photo.find({}, "-_id -__v -createdAt -updatedAt").sort({ id: 1 }).lean();
    return response.status(200).json({
      success: true,
      data: photos,
    });
  } catch (error) {
    return next(error);
  }
}

async function getPhotoById(request, response, next) {
  try {
    const photoId = Number(request.params.id);
    const photo = await Photo.findOne({ id: photoId }, "-_id -__v -createdAt -updatedAt").lean();
    if (!photo) {
      return response.status(404).json({
        success: false,
        message: "Photo not found.",
      });
    }
    return response.status(200).json({
      success: true,
      data: photo,
    });
  } catch (error) {
    return next(error);
  }
}

async function createPhoto(request, response, next) {
  try {
    const { title, category, src, photographer, location, description } = request.body;
    if (!title || !category || !src || !photographer || !location) {
      return response.status(400).json({
        success: false,
        message: "Please provide title, category, src, photographer, and location.",
      });
    }

    const latest = await Photo.findOne().sort({ id: -1 }).lean();
    const nextId = latest ? Math.max(latest.id + 1, Date.now()) : 1;

    const created = await Photo.create({
      id: request.body.id ? Number(request.body.id) : nextId,
      title: title.trim(),
      category: category.trim(),
      src: src.trim(),
      photographer: photographer.trim(),
      location: location.trim(),
      description: (description || "").trim(),
      likes: 0,
    });

    const { _id, __v, createdAt, updatedAt, ...photoData } = created.toObject();
    return response.status(201).json({
      success: true,
      data: photoData,
    });
  } catch (error) {
    return next(error);
  }
}

async function updatePhoto(request, response, next) {
  try {
    const photoId = Number(request.params.id);
    const updates = {};
    const allowedFields = ["title", "category", "src", "photographer", "location", "description"];
    allowedFields.forEach((field) => {
      if (request.body[field] !== undefined) {
        updates[field] = String(request.body[field]).trim();
      }
    });

    const updated = await Photo.findOneAndUpdate(
      { id: photoId },
      { $set: updates },
      { new: true, runValidators: true, projection: "-_id -__v -createdAt -updatedAt" }
    ).lean();

    if (!updated) {
      return response.status(404).json({
        success: false,
        message: "Photo not found.",
      });
    }

    return response.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    return next(error);
  }
}

async function deletePhoto(request, response, next) {
  try {
    const photoId = Number(request.params.id);
    const deleted = await Photo.findOneAndDelete({ id: photoId }).lean();
    if (!deleted) {
      return response.status(404).json({
        success: false,
        message: "Photo not found.",
      });
    }

    return response.status(200).json({
      success: true,
      message: "Photo deleted.",
    });
  } catch (error) {
    return next(error);
  }
}

async function toggleLikePhoto(request, response, next) {
  try {
    const photoId = Number(request.params.id);
    const delta = request.body && request.body.liked === false ? -1 : 1;

    const photo = await Photo.findOne({ id: photoId });
    if (!photo) {
      return response.status(404).json({
        success: false,
        message: "Photo not found.",
      });
    }

    photo.likes = Math.max(0, (photo.likes || 0) + delta);
    await photo.save();

    if (request.user && request.user.email) {
      const user = await User.findOne({ email: request.user.email });
      if (user) {
        const hasLike = user.likedPhotos.includes(photoId);
        if (delta > 0 && !hasLike) {
          user.likedPhotos.push(photoId);
        } else if (delta < 0 && hasLike) {
          user.likedPhotos = user.likedPhotos.filter((id) => id !== photoId);
        }
        await user.save();
      }
    }

    return response.status(200).json({
      success: true,
      data: { id: photo.id, likes: photo.likes },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getPhotos,
  getPhotoById,
  createPhoto,
  updatePhoto,
  deletePhoto,
  toggleLikePhoto,
};
