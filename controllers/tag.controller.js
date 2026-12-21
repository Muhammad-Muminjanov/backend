const { Tag } = require("../model/tagSchema");

// -------------------- Register Tag --------------------
const postRegisterTag = async (req, res) => {
  try {
    const { name } = req.body;

    const existingTag = await Tag.findOne({ name });
    if (existingTag) {
      return res.status(409).json({
        success: false,
        message: "Bu teg allaqachon mavjud",
      });
    }

    const newTag = await Tag.create({
      name,
    });

    return res.status(201).json({
      success: true,
      message: "Teg qo‘shildi",
      data: newTag,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Bu ma’lumot allaqachon mavjud",
      });
    }

    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Kiritilgan ma’lumotlarni tekshiring",
      });
    }

    console.error(error.name, error.code);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik yuz berdi",
    });
  }
};

// -------------------- Get All Tag --------------------
const getTag = async (req, res) => {
  try {
    const tagList = await Tag.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Teglar ro‘yxati olindi",
      data: tagList,
    });
  } catch (error) {
    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Kiritilgan ma’lumotlarni tekshiring",
      });
    }

    console.error(error.name, error.code);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik yuz berdi",
    });
  }
};

// -------------------- Get Tag By ID --------------------
const getTagById = async (req, res) => {
  try {
    const tagId = req.params.id;
    const tag = await Tag.findById(tagId);

    if (!tag) {
      return res.status(404).json({ success: false, message: "Teg topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Teg topildi",
      data: tag,
    });
  } catch (error) {
    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Kiritilgan ma’lumotlarni tekshiring",
      });
    }

    console.error(error.name, error.code);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik yuz berdi",
    });
  }
};

// -------------------- Update Tag --------------------
const updateTag = async (req, res) => {
  try {
    const tagId = req.params.id;
    const { name } = req.body;

    const changes = {};
    if (name !== undefined) changes.name = name;

    const updatedTag = await Tag.findByIdAndUpdate(
      tagId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedTag) {
      return res.status(404).json({ success: false, message: "Teg topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Teg yangilandi",
      data: updatedTag,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Bu ma’lumot allaqachon mavjud",
      });
    }

    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Kiritilgan ma’lumotlarni tekshiring",
      });
    }

    console.error(error.name, error.code);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik yuz berdi",
    });
  }
};

// -------------------- Delete Tag --------------------
const deleteTag = async (req, res) => {
  try {
    const tagId = req.params.id;
    const deletedTag = await Tag.findByIdAndDelete(tagId);

    if (!deletedTag) {
      return res.status(404).json({ success: false, message: "Teg topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Teg o‘chirildi",
      data: deletedTag,
    });
  } catch (error) {
    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Kiritilgan ma’lumotlarni tekshiring",
      });
    }

    console.error(error.name, error.code);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik yuz berdi",
    });
  }
};

// -------------------- Search Tag --------------------
const searchTag = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { name: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
    }

    const result = filters.length ? await Tag.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Teg topilmadi",
      data: result,
    });
  } catch (error) {
    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Kiritilgan ma’lumotlarni tekshiring",
      });
    }

    console.error(error.name, error.code);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik yuz berdi",
    });
  }
};

module.exports = {
  postRegisterTag,
  getTag,
  searchTag,
  getTagById,
  updateTag,
  deleteTag,
};
