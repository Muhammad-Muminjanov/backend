const { Payment } = require("../model/paymentSchema");

// -------------------- Register Payment --------------------
const postRegisterPayment = async (req, res) => {
  try {
    const {
      order_id,
      amount,
      method,
      status,
      transaction_code,
      paid_at,
    } = req.body;

    const newPayment = await Payment.create({
      order_id,
      amount,
      method,
      status,
      transaction_code,
      paid_at,
    });

    return res.status(201).json({
      success: true,
      message: "To‘lov qo‘shildi",
      data: newPayment,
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

// -------------------- Get All Payment --------------------
const getPayment = async (req, res) => {
  try {
    const paymentList = await Payment.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "To‘lovlar ro‘yxati olindi",
      data: paymentList,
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

// -------------------- Get Payment By ID --------------------
const getPaymentById = async (req, res) => {
  try {
    const paymentId = req.params.id;
    const payment = await Payment.findById(paymentId)
      .populate("order_id");

    if (!payment) {
      return res.status(404).json({ success: false, message: "To‘lov topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "To‘lov topildi",
      data: payment,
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

// -------------------- Update Payment --------------------
const updatePayment = async (req, res) => {
  try {
    const paymentId = req.params.id;
    const {
      order_id,
      amount,
      method,
      status,
      transaction_code,
      paid_at,
    } = req.body;

    const changes = {};
    if (order_id !== undefined) changes.order_id = order_id;
    if (amount !== undefined) changes.amount = amount;
    if (method !== undefined) changes.method = method;
    if (status !== undefined) changes.status = status;
    if (transaction_code !== undefined) changes.transaction_code = transaction_code;
    if (paid_at !== undefined) changes.paid_at = paid_at;

    const updatedPayment = await Payment.findByIdAndUpdate(
      paymentId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedPayment) {
      return res.status(404).json({ success: false, message: "To‘lov topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "To‘lov yangilandi",
      data: updatedPayment,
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

// -------------------- Delete Payment --------------------
const deletePayment = async (req, res) => {
  try {
    const paymentId = req.params.id;
    const deletedPayment = await Payment.findByIdAndDelete(paymentId);

    if (!deletedPayment) {
      return res.status(404).json({ success: false, message: "To‘lov topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "To‘lov o‘chirildi",
      data: deletedPayment,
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

// -------------------- Search Payment --------------------
const searchPayment = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { method: pattern },
      { status: pattern },
      { transaction_code: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ order_id: text });
    }

    const result = filters.length ? await Payment.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "To‘lov topilmadi",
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
  postRegisterPayment,
  getPayment,
  searchPayment,
  getPaymentById,
  updatePayment,
  deletePayment,
};
