const { Review } = require("../model/reviewSchema");

// -------------------- Register Review --------------------
const postRegisterReview = async (req, res) => {
  try {
    const {
      user_id,
      product_id,
      rating,
      comment,
    } = req.body;

    const newReview = await Review.create({
      user_id,
      product_id,
      rating,
      comment,
    });

    return res.status(201).json({
      success: true,
      message: "Sharh qo‘shildi",
      data: newReview,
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

// -------------------- Get All Review --------------------
const getReview = async (req, res) => {
  try {
    const reviewList = await Review.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Sharhlar ro‘yxati olindi",
      data: reviewList,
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

// -------------------- Get Review By ID --------------------
const getReviewById = async (req, res) => {
  try {
    const reviewId = req.params.id;
    const review = await Review.findById(reviewId)
      .populate("user_id")
      .populate("product_id");

    if (!review) {
      return res.status(404).json({ success: false, message: "Sharh topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Sharh topildi",
      data: review,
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

// -------------------- Update Review --------------------
const updateReview = async (req, res) => {
  try {
    const reviewId = req.params.id;
    const {
      user_id,
      product_id,
      rating,
      comment,
    } = req.body;

    const changes = {};
    if (user_id !== undefined) changes.user_id = user_id;
    if (product_id !== undefined) changes.product_id = product_id;
    if (rating !== undefined) changes.rating = rating;
    if (comment !== undefined) changes.comment = comment;

    const updatedReview = await Review.findByIdAndUpdate(
      reviewId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedReview) {
      return res.status(404).json({ success: false, message: "Sharh topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Sharh yangilandi",
      data: updatedReview,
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

// -------------------- Delete Review --------------------
const deleteReview = async (req, res) => {
  try {
    const reviewId = req.params.id;
    const deletedReview = await Review.findByIdAndDelete(reviewId);

    if (!deletedReview) {
      return res.status(404).json({ success: false, message: "Sharh topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Sharh o‘chirildi",
      data: deletedReview,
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

// -------------------- Search Review --------------------
const searchReview = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { comment: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ user_id: text });
      filters.push({ product_id: text });
    }

    const result = filters.length ? await Review.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Sharh topilmadi",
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
  postRegisterReview,
  getReview,
  searchReview,
  getReviewById,
  updateReview,
  deleteReview,
};
