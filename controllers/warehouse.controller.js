const { Warehouse } = require("../model/warehouseSchema");

// -------------------- Register Warehouse --------------------
const postRegisterWarehouse = async (req, res) => {
  try {
    const {
      name,
      city,
      address,
      phone_number,
    } = req.body;

    const newWarehouse = await Warehouse.create({
      name,
      city,
      address,
      phone_number,
    });

    return res.status(201).json({
      success: true,
      message: "Ombor qo‘shildi",
      data: newWarehouse,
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

// -------------------- Get All Warehouse --------------------
const getWarehouse = async (req, res) => {
  try {
    const warehouseList = await Warehouse.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Omborlar ro‘yxati olindi",
      data: warehouseList,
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

// -------------------- Get Warehouse By ID --------------------
const getWarehouseById = async (req, res) => {
  try {
    const warehouseId = req.params.id;
    const warehouse = await Warehouse.findById(warehouseId);

    if (!warehouse) {
      return res.status(404).json({ success: false, message: "Ombor topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Ombor topildi",
      data: warehouse,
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

// -------------------- Update Warehouse --------------------
const updateWarehouse = async (req, res) => {
  try {
    const warehouseId = req.params.id;
    const {
      name,
      city,
      address,
      phone_number,
    } = req.body;

    const changes = {};
    if (name !== undefined) changes.name = name;
    if (city !== undefined) changes.city = city;
    if (address !== undefined) changes.address = address;
    if (phone_number !== undefined) changes.phone_number = phone_number;

    const updatedWarehouse = await Warehouse.findByIdAndUpdate(
      warehouseId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedWarehouse) {
      return res.status(404).json({ success: false, message: "Ombor topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Ombor yangilandi",
      data: updatedWarehouse,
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

// -------------------- Delete Warehouse --------------------
const deleteWarehouse = async (req, res) => {
  try {
    const warehouseId = req.params.id;
    const deletedWarehouse = await Warehouse.findByIdAndDelete(warehouseId);

    if (!deletedWarehouse) {
      return res.status(404).json({ success: false, message: "Ombor topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Ombor o‘chirildi",
      data: deletedWarehouse,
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

// -------------------- Search Warehouse --------------------
const searchWarehouse = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { name: pattern },
      { city: pattern },
      { address: pattern },
      { phone_number: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
    }

    const result = filters.length ? await Warehouse.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Ombor topilmadi",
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
  postRegisterWarehouse,
  getWarehouse,
  searchWarehouse,
  getWarehouseById,
  updateWarehouse,
  deleteWarehouse,
};
