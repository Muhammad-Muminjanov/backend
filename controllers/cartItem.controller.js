const { CartItem } = require("../model/cartItemSchema");

// -------------------- Register CartItem --------------------
const postRegisterCartItem = async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;

    const existingCartItem = await CartItem.findOne({ user_id, product_id });
    if (existingCartItem) {
      return res.status(409).json({
        success: false,
        message: "Bu savatdagi mahsulot allaqachon mavjud",
      });
    }

    const newCartItem = await CartItem.create({
      user_id,
      product_id,
      quantity,
    });

    return res.status(201).json({
      success: true,
      message: "Savatdagi mahsulot qo‘shildi",
      data: newCartItem,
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

// -------------------- Get All CartItem --------------------
const getCartItem = async (req, res) => {
  try {
    const cartItemList = await CartItem.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Savatdagi mahsulotlar ro‘yxati olindi",
      data: cartItemList,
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

// -------------------- Get CartItem By ID --------------------
const getCartItemById = async (req, res) => {
  try {
    const cartItemId = req.params.id;
    const cartItem = await CartItem.findById(cartItemId)
      .populate("user_id")
      .populate("product_id");

    if (!cartItem) {
      return res.status(404).json({ success: false, message: "Savatdagi mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Savatdagi mahsulot topildi",
      data: cartItem,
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

// -------------------- Update CartItem --------------------
const updateCartItem = async (req, res) => {
  try {
    const cartItemId = req.params.id;
    const { user_id, product_id, quantity } = req.body;

    const changes = {};
    if (user_id !== undefined) changes.user_id = user_id;
    if (product_id !== undefined) changes.product_id = product_id;
    if (quantity !== undefined) changes.quantity = quantity;

    const updatedCartItem = await CartItem.findByIdAndUpdate(
      cartItemId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedCartItem) {
      return res.status(404).json({ success: false, message: "Savatdagi mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Savatdagi mahsulot yangilandi",
      data: updatedCartItem,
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

// -------------------- Delete CartItem --------------------
const deleteCartItem = async (req, res) => {
  try {
    const cartItemId = req.params.id;
    const deletedCartItem = await CartItem.findByIdAndDelete(cartItemId);

    if (!deletedCartItem) {
      return res.status(404).json({ success: false, message: "Savatdagi mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Savatdagi mahsulot o‘chirildi",
      data: deletedCartItem,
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

// -------------------- Search CartItem --------------------
const searchCartItem = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const filters = [];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ user_id: text });
      filters.push({ product_id: text });
    }

    const result = filters.length ? await CartItem.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Savatdagi mahsulot topilmadi",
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
  postRegisterCartItem,
  getCartItem,
  searchCartItem,
  getCartItemById,
  updateCartItem,
  deleteCartItem,
};
