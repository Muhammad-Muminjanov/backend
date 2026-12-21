const { ProductTag } = require("../model/productTagSchema");

// -------------------- Register ProductTag --------------------
const postRegisterProductTag = async (req, res) => {
  try {
    const { product_id, tag_id } = req.body;

    const existingProductTag = await ProductTag.findOne({ product_id, tag_id });
    if (existingProductTag) {
      return res.status(409).json({
        success: false,
        message: "Bu mahsulot tegi allaqachon mavjud",
      });
    }

    const newProductTag = await ProductTag.create({
      product_id,
      tag_id,
    });

    return res.status(201).json({
      success: true,
      message: "Mahsulot tegi qo‘shildi",
      data: newProductTag,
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

// -------------------- Get All ProductTag --------------------
const getProductTag = async (req, res) => {
  try {
    const productTagList = await ProductTag.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Mahsulot tegilar ro‘yxati olindi",
      data: productTagList,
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

// -------------------- Get ProductTag By ID --------------------
const getProductTagById = async (req, res) => {
  try {
    const productTagId = req.params.id;
    const productTag = await ProductTag.findById(productTagId)
      .populate("product_id")
      .populate("tag_id");

    if (!productTag) {
      return res.status(404).json({ success: false, message: "Mahsulot tegi topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Mahsulot tegi topildi",
      data: productTag,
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

// -------------------- Update ProductTag --------------------
const updateProductTag = async (req, res) => {
  try {
    const productTagId = req.params.id;
    const { product_id, tag_id } = req.body;

    const changes = {};
    if (product_id !== undefined) changes.product_id = product_id;
    if (tag_id !== undefined) changes.tag_id = tag_id;

    const updatedProductTag = await ProductTag.findByIdAndUpdate(
      productTagId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedProductTag) {
      return res.status(404).json({ success: false, message: "Mahsulot tegi topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Mahsulot tegi yangilandi",
      data: updatedProductTag,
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

// -------------------- Delete ProductTag --------------------
const deleteProductTag = async (req, res) => {
  try {
    const productTagId = req.params.id;
    const deletedProductTag = await ProductTag.findByIdAndDelete(productTagId);

    if (!deletedProductTag) {
      return res.status(404).json({ success: false, message: "Mahsulot tegi topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Mahsulot tegi o‘chirildi",
      data: deletedProductTag,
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

// -------------------- Search ProductTag --------------------
const searchProductTag = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const filters = [];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ product_id: text });
      filters.push({ tag_id: text });
    }

    const result = filters.length ? await ProductTag.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Mahsulot tegi topilmadi",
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
  postRegisterProductTag,
  getProductTag,
  searchProductTag,
  getProductTagById,
  updateProductTag,
  deleteProductTag,
};
