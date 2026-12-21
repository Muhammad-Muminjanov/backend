const { Category } = require("../model/categorySchema");

// -------------------- Register Category --------------------
const postRegisterCategory = async (req, res) => {
  try {
    const { parent_id, name, slug } = req.body;

    const existingCategory = await Category.findOne({ slug });
    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Bu kategoriya allaqachon mavjud",
      });
    }

    const newCategory = await Category.create({
      parent_id,
      name,
      slug,
    });

    return res.status(201).json({
      success: true,
      message: "Kategoriya qo‘shildi",
      data: newCategory,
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

// -------------------- Get All Category --------------------
const getCategory = async (req, res) => {
  try {
    const categoryList = await Category.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Kategoriyalar ro‘yxati olindi",
      data: categoryList,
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

// -------------------- Get Category By ID --------------------
const getCategoryById = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const category = await Category.findById(categoryId)
      .populate("parent_id");

    if (!category) {
      return res.status(404).json({ success: false, message: "Kategoriya topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Kategoriya topildi",
      data: category,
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

// -------------------- Update Category --------------------
const updateCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const { parent_id, name, slug } = req.body;

    const changes = {};
    if (parent_id !== undefined) changes.parent_id = parent_id;
    if (name !== undefined) changes.name = name;
    if (slug !== undefined) changes.slug = slug;

    const updatedCategory = await Category.findByIdAndUpdate(
      categoryId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedCategory) {
      return res.status(404).json({ success: false, message: "Kategoriya topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Kategoriya yangilandi",
      data: updatedCategory,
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

// -------------------- Delete Category --------------------
const deleteCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const deletedCategory = await Category.findByIdAndDelete(categoryId);

    if (!deletedCategory) {
      return res.status(404).json({ success: false, message: "Kategoriya topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Kategoriya o‘chirildi",
      data: deletedCategory,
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

// -------------------- Search Category --------------------
const searchCategory = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { name: pattern },
      { slug: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ parent_id: text });
    }

    const result = filters.length ? await Category.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Kategoriya topilmadi",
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
  postRegisterCategory,
  getCategory,
  searchCategory,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
