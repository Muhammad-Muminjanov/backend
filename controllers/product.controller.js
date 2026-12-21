const { Product } = require("../model/productSchema");

// -------------------- Register Product --------------------
const postRegisterProduct = async (req, res) => {
  try {
    const {
      category_id,
      brand_id,
      name,
      description,
      price,
      discount_percent,
      is_active,
    } = req.body;

    const newProduct = await Product.create({
      category_id,
      brand_id,
      name,
      description,
      price,
      discount_percent,
      is_active,
    });

    return res.status(201).json({
      success: true,
      message: "Mahsulot qo‘shildi",
      data: newProduct,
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

// -------------------- Get All Product --------------------
const getProduct = async (req, res) => {
  try {
    const productList = await Product.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Mahsulotlar ro‘yxati olindi",
      data: productList,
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

// -------------------- Get Product By ID --------------------
const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId)
      .populate("category_id")
      .populate("brand_id");

    if (!product) {
      return res.status(404).json({ success: false, message: "Mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Mahsulot topildi",
      data: product,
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

// -------------------- Update Product --------------------
const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const {
      category_id,
      brand_id,
      name,
      description,
      price,
      discount_percent,
      is_active,
    } = req.body;

    const changes = {};
    if (category_id !== undefined) changes.category_id = category_id;
    if (brand_id !== undefined) changes.brand_id = brand_id;
    if (name !== undefined) changes.name = name;
    if (description !== undefined) changes.description = description;
    if (price !== undefined) changes.price = price;
    if (discount_percent !== undefined) changes.discount_percent = discount_percent;
    if (is_active !== undefined) changes.is_active = is_active;

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedProduct) {
      return res.status(404).json({ success: false, message: "Mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Mahsulot yangilandi",
      data: updatedProduct,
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

// -------------------- Delete Product --------------------
const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      return res.status(404).json({ success: false, message: "Mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Mahsulot o‘chirildi",
      data: deletedProduct,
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

// -------------------- Search Product --------------------
const searchProduct = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { name: pattern },
      { description: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ category_id: text });
      filters.push({ brand_id: text });
    }

    const result = filters.length ? await Product.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Mahsulot topilmadi",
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
  postRegisterProduct,
  getProduct,
  searchProduct,
  getProductById,
  updateProduct,
  deleteProduct,
};
