const { Address } = require("../model/addressSchema");

// -------------------- Register Address --------------------
const postRegisterAddress = async (req, res) => {
  try {
    const {
      user_id,
      city,
      district,
      street,
      house_number,
      postal_code,
      is_default,
    } = req.body;

    const newAddress = await Address.create({
      user_id,
      city,
      district,
      street,
      house_number,
      postal_code,
      is_default,
    });

    return res.status(201).json({
      success: true,
      message: "Manzil qo‘shildi",
      data: newAddress,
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

// -------------------- Get All Address --------------------
const getAddress = async (req, res) => {
  try {
    const addressList = await Address.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Manzillar ro‘yxati olindi",
      data: addressList,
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

// -------------------- Get Address By ID --------------------
const getAddressById = async (req, res) => {
  try {
    const addressId = req.params.id;
    const address = await Address.findById(addressId)
      .populate("user_id");

    if (!address) {
      return res.status(404).json({ success: false, message: "Manzil topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Manzil topildi",
      data: address,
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

// -------------------- Update Address --------------------
const updateAddress = async (req, res) => {
  try {
    const addressId = req.params.id;
    const {
      user_id,
      city,
      district,
      street,
      house_number,
      postal_code,
      is_default,
    } = req.body;
    

    const changes = {};
    if (user_id !== undefined) changes.user_id = user_id;
    if (city !== undefined) changes.city = city;
    if (district !== undefined) changes.district = district;
    if (street !== undefined) changes.street = street;
    if (house_number !== undefined) changes.house_number = house_number;
    if (postal_code !== undefined) changes.postal_code = postal_code;
    if (is_default !== undefined) changes.is_default = is_default;

    const updatedAddress = await Address.findByIdAndUpdate(
      addressId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedAddress) {
      return res.status(404).json({ success: false, message: "Manzil topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Manzil yangilandi",
      data: updatedAddress,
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

// -------------------- Delete Address --------------------
const deleteAddress = async (req, res) => {
  try {
    const addressId = req.params.id;
    const deletedAddress = await Address.findByIdAndDelete(addressId);

    if (!deletedAddress) {
      return res.status(404).json({ success: false, message: "Manzil topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Manzil o‘chirildi",
      data: deletedAddress,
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

// -------------------- Search Address --------------------
const searchAddress = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { city: pattern },
      { district: pattern },
      { street: pattern },
      { house_number: pattern },
      { postal_code: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ user_id: text });
    }

    const result = filters.length ? await Address.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Manzil topilmadi",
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
  postRegisterAddress,
  getAddress,
  searchAddress,
  getAddressById,
  updateAddress,
  deleteAddress,
};
