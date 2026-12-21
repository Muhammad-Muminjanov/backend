const { OrderItem } = require("../model/orderItemSchema");

// -------------------- Register OrderItem --------------------
const postRegisterOrderItem = async (req, res) => {
  try {
    const {
      order_id,
      product_id,
      quantity,
      unit_price,
    } = req.body;

    const newOrderItem = await OrderItem.create({
      order_id,
      product_id,
      quantity,
      unit_price,
    });

    return res.status(201).json({
      success: true,
      message: "Buyurtmadagi mahsulot qo‘shildi",
      data: newOrderItem,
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

// -------------------- Get All OrderItem --------------------
const getOrderItem = async (req, res) => {
  try {
    const orderItemList = await OrderItem.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Buyurtmadagi mahsulotlar ro‘yxati olindi",
      data: orderItemList,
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

// -------------------- Get OrderItem By ID --------------------
const getOrderItemById = async (req, res) => {
  try {
    const orderItemId = req.params.id;
    const orderItem = await OrderItem.findById(orderItemId)
      .populate("order_id")
      .populate("product_id");

    if (!orderItem) {
      return res.status(404).json({ success: false, message: "Buyurtmadagi mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Buyurtmadagi mahsulot topildi",
      data: orderItem,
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

// -------------------- Update OrderItem --------------------
const updateOrderItem = async (req, res) => {
  try {
    const orderItemId = req.params.id;
    const {
      order_id,
      product_id,
      quantity,
      unit_price,
    } = req.body;

    const changes = {};
    if (order_id !== undefined) changes.order_id = order_id;
    if (product_id !== undefined) changes.product_id = product_id;
    if (quantity !== undefined) changes.quantity = quantity;
    if (unit_price !== undefined) changes.unit_price = unit_price;

    const updatedOrderItem = await OrderItem.findByIdAndUpdate(
      orderItemId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedOrderItem) {
      return res.status(404).json({ success: false, message: "Buyurtmadagi mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Buyurtmadagi mahsulot yangilandi",
      data: updatedOrderItem,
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

// -------------------- Delete OrderItem --------------------
const deleteOrderItem = async (req, res) => {
  try {
    const orderItemId = req.params.id;
    const deletedOrderItem = await OrderItem.findByIdAndDelete(orderItemId);

    if (!deletedOrderItem) {
      return res.status(404).json({ success: false, message: "Buyurtmadagi mahsulot topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Buyurtmadagi mahsulot o‘chirildi",
      data: deletedOrderItem,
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

// -------------------- Search OrderItem --------------------
const searchOrderItem = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const filters = [];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ order_id: text });
      filters.push({ product_id: text });
    }

    const result = filters.length ? await OrderItem.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Buyurtmadagi mahsulot topilmadi",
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
  postRegisterOrderItem,
  getOrderItem,
  searchOrderItem,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem,
};
