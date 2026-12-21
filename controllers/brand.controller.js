const { Brand } = require("../model/brandSchema");

// -------------------- Register Brand --------------------
const postRegisterBrand = async (req, res) => {
  try {
    const { name, country, website } = req.body;

    const existingBrand = await Brand.findOne({ name });
    if (existingBrand) {
      return res.status(409).json({
        success: false,
        message: "Bu brend allaqachon mavjud",
      });
    }

    const newBrand = await Brand.create({
      name,
      country,
      website,
    });

    return res.status(201).json({
      success: true,
      message: "Brend qo‘shildi",
      data: newBrand,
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

// -------------------- Get All Brand --------------------
const getBrand = async (req, res) => {
  try {
    const brandList = await Brand.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Brendlar ro‘yxati olindi",
      data: brandList,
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

// -------------------- Get Brand By ID --------------------
const getBrandById = async (req, res) => {
  try {
    const brandId = req.params.id;
    const brand = await Brand.findById(brandId);

    if (!brand) {
      return res.status(404).json({ success: false, message: "Brend topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Brend topildi",
      data: brand,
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

// -------------------- Update Brand --------------------
const updateBrand = async (req, res) => {
  try {
    const brandId = req.params.id;
    const { name, country, website } = req.body;

    const changes = {};
    if (name !== undefined) changes.name = name;
    if (country !== undefined) changes.country = country;
    if (website !== undefined) changes.website = website;

    const updatedBrand = await Brand.findByIdAndUpdate(
      brandId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedBrand) {
      return res.status(404).json({ success: false, message: "Brend topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Brend yangilandi",
      data: updatedBrand,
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

// -------------------- Delete Brand --------------------
const deleteBrand = async (req, res) => {
  try {
    const brandId = req.params.id;
    const deletedBrand = await Brand.findByIdAndDelete(brandId);

    if (!deletedBrand) {
      return res.status(404).json({ success: false, message: "Brend topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Brend o‘chirildi",
      data: deletedBrand,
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

// -------------------- Search Brand --------------------
const searchBrand = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { name: pattern },
      { country: pattern },
      { website: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
    }

    const result = filters.length ? await Brand.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Brend topilmadi",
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
  postRegisterBrand,
  getBrand,
  searchBrand,
  getBrandById,
  updateBrand,
  deleteBrand,
};
