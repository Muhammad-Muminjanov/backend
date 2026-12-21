const { Coupon } = require("../model/couponSchema");

// -------------------- Register Coupon --------------------
const postRegisterCoupon = async (req, res) => {
  try {
    const {
      code,
      discount_percent,
      valid_from,
      valid_to,
      usage_limit,
      is_active,
    } = req.body;

    const existingCoupon = await Coupon.findOne({ code });
    if (existingCoupon) {
      return res.status(409).json({
        success: false,
        message: "Bu kupon allaqachon mavjud",
      });
    }

    const newCoupon = await Coupon.create({
      code,
      discount_percent,
      valid_from,
      valid_to,
      usage_limit,
      is_active,
    });

    return res.status(201).json({
      success: true,
      message: "Kupon qo‘shildi",
      data: newCoupon,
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

// -------------------- Get All Coupon --------------------
const getCoupon = async (req, res) => {
  try {
    const couponList = await Coupon.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Kuponlar ro‘yxati olindi",
      data: couponList,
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

// -------------------- Get Coupon By ID --------------------
const getCouponById = async (req, res) => {
  try {
    const couponId = req.params.id;
    const coupon = await Coupon.findById(couponId);

    if (!coupon) {
      return res.status(404).json({ success: false, message: "Kupon topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Kupon topildi",
      data: coupon,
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

// -------------------- Update Coupon --------------------
const updateCoupon = async (req, res) => {
  try {
    const couponId = req.params.id;
    const {
      code,
      discount_percent,
      valid_from,
      valid_to,
      usage_limit,
      is_active,
    } = req.body;

    const changes = {};
    if (code !== undefined) changes.code = code;
    if (discount_percent !== undefined) changes.discount_percent = discount_percent;
    if (valid_from !== undefined) changes.valid_from = valid_from;
    if (valid_to !== undefined) changes.valid_to = valid_to;
    if (usage_limit !== undefined) changes.usage_limit = usage_limit;
    if (is_active !== undefined) changes.is_active = is_active;

    const updatedCoupon = await Coupon.findByIdAndUpdate(
      couponId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedCoupon) {
      return res.status(404).json({ success: false, message: "Kupon topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Kupon yangilandi",
      data: updatedCoupon,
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

// -------------------- Delete Coupon --------------------
const deleteCoupon = async (req, res) => {
  try {
    const couponId = req.params.id;
    const deletedCoupon = await Coupon.findByIdAndDelete(couponId);

    if (!deletedCoupon) {
      return res.status(404).json({ success: false, message: "Kupon topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Kupon o‘chirildi",
      data: deletedCoupon,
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

// -------------------- Search Coupon --------------------
const searchCoupon = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { code: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
    }

    const result = filters.length ? await Coupon.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Kupon topilmadi",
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
  postRegisterCoupon,
  getCoupon,
  searchCoupon,
  getCouponById,
  updateCoupon,
  deleteCoupon,
};
