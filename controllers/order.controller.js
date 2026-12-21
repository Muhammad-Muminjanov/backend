const { Order } = require("../model/orderSchema");

// -------------------- Register Order --------------------
const postRegisterOrder = async (req, res) => {
  try {
    const {
      user_id,
      address_id,
      coupon_id,
      status,
      total_amount,
      delivered_at,
    } = req.body;

    const newOrder = await Order.create({
      user_id,
      address_id,
      coupon_id,
      status,
      total_amount,
      delivered_at,
    });

    return res.status(201).json({
      success: true,
      message: "Buyurtma qo‘shildi",
      data: newOrder,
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

// -------------------- Get All Order --------------------
const getOrder = async (req, res) => {
  try {
    const orderList = await Order.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Buyurtmalar ro‘yxati olindi",
      data: orderList,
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

// -------------------- Get Order By ID --------------------
const getOrderById = async (req, res) => {
  try {
    const orderId = req.params.id;
    const order = await Order.findById(orderId)
      .populate("user_id")
      .populate("address_id")
      .populate("coupon_id");

    if (!order) {
      return res.status(404).json({ success: false, message: "Buyurtma topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Buyurtma topildi",
      data: order,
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

// -------------------- Update Order --------------------
const updateOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const {
      user_id,
      address_id,
      coupon_id,
      status,
      total_amount,
      delivered_at,
    } = req.body;

    const changes = {};
    if (user_id !== undefined) changes.user_id = user_id;
    if (address_id !== undefined) changes.address_id = address_id;
    if (coupon_id !== undefined) changes.coupon_id = coupon_id;
    if (status !== undefined) changes.status = status;
    if (total_amount !== undefined) changes.total_amount = total_amount;
    if (delivered_at !== undefined) changes.delivered_at = delivered_at;

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: "Buyurtma topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Buyurtma yangilandi",
      data: updatedOrder,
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

// -------------------- Delete Order --------------------
const deleteOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const deletedOrder = await Order.findByIdAndDelete(orderId);

    if (!deletedOrder) {
      return res.status(404).json({ success: false, message: "Buyurtma topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Buyurtma o‘chirildi",
      data: deletedOrder,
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

// -------------------- Search Order --------------------
const searchOrder = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { status: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ user_id: text });
      filters.push({ address_id: text });
      filters.push({ coupon_id: text });
    }

    const result = filters.length ? await Order.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Buyurtma topilmadi",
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
  postRegisterOrder,
  getOrder,
  searchOrder,
  getOrderById,
  updateOrder,
  deleteOrder,
};
