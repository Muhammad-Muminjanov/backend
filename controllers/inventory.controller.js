const { Inventory } = require("../model/inventorySchema");

// -------------------- Register Inventory --------------------
const postRegisterInventory = async (req, res) => {
  try {
    const {
      product_id,
      warehouse_id,
      quantity,
    } = req.body;

    const existingInventory = await Inventory.findOne({ product_id, warehouse_id });
    if (existingInventory) {
      return res.status(409).json({
        success: false,
        message: "Bu ombor qoldig‘i allaqachon mavjud",
      });
    }

    const newInventory = await Inventory.create({
      product_id,
      warehouse_id,
      quantity,
    });

    return res.status(201).json({
      success: true,
      message: "Ombor qoldig‘i qo‘shildi",
      data: newInventory,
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

// -------------------- Get All Inventory --------------------
const getInventory = async (req, res) => {
  try {
    const inventoryList = await Inventory.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Ombor qoldiqlari olindi",
      data: inventoryList,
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

// -------------------- Get Inventory By ID --------------------
const getInventoryById = async (req, res) => {
  try {
    const inventoryId = req.params.id;
    const inventory = await Inventory.findById(inventoryId)
      .populate("product_id")
      .populate("warehouse_id");

    if (!inventory) {
      return res.status(404).json({ success: false, message: "Ombor qoldig‘i topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Ombor qoldig‘i topildi",
      data: inventory,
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

// -------------------- Update Inventory --------------------
const updateInventory = async (req, res) => {
  try {
    const inventoryId = req.params.id;
    const {
      product_id,
      warehouse_id,
      quantity,
    } = req.body;

    const changes = {};
    if (product_id !== undefined) changes.product_id = product_id;
    if (warehouse_id !== undefined) changes.warehouse_id = warehouse_id;
    if (quantity !== undefined) changes.quantity = quantity;

    const updatedInventory = await Inventory.findByIdAndUpdate(
      inventoryId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedInventory) {
      return res.status(404).json({ success: false, message: "Ombor qoldig‘i topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Ombor qoldig‘i yangilandi",
      data: updatedInventory,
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

// -------------------- Delete Inventory --------------------
const deleteInventory = async (req, res) => {
  try {
    const inventoryId = req.params.id;
    const deletedInventory = await Inventory.findByIdAndDelete(inventoryId);

    if (!deletedInventory) {
      return res.status(404).json({ success: false, message: "Ombor qoldig‘i topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Ombor qoldig‘i o‘chirildi",
      data: deletedInventory,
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

// -------------------- Search Inventory --------------------
const searchInventory = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const filters = [];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
      filters.push({ product_id: text });
      filters.push({ warehouse_id: text });
    }

    const result = filters.length ? await Inventory.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Ombor qoldig‘i topilmadi",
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
  postRegisterInventory,
  getInventory,
  searchInventory,
  getInventoryById,
  updateInventory,
  deleteInventory,
};
