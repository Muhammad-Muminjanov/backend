const { User } = require("../model/userSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// -------------------- Register User --------------------
const postRegister = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      phone_number,
      password,
      birth_date,
      is_active,
    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Bu foydalanuvchi allaqachon mavjud",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      first_name,
      last_name,
      email,
      phone_number,
      password_hash: hashedPassword,
      birth_date,
      is_active,
    });
    await newUser.save();

    const user = newUser.toObject();
    delete user.password_hash;

    return res.status(201).json({
      success: true,
      message: "Foydalanuvchi ro‘yxatdan o‘tdi",
      data: user,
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

// -------------------- Get All User --------------------
const getUsers = async (req, res) => {
  try {
    const userList = await User.find().limit(100);

    return res.status(200).json({
      success: true,
      message: "Foydalanuvchilar ro‘yxati olindi",
      data: userList,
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

// -------------------- Get User By ID --------------------
const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Foydalanuvchi topildi",
      data: user,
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

// -------------------- Update User --------------------
const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const {
      first_name,
      last_name,
      email,
      phone_number,
      password,
      birth_date,
      is_active,
    } = req.body;

    const changes = {};
    if (first_name !== undefined) changes.first_name = first_name;
    if (last_name !== undefined) changes.last_name = last_name;
    if (email !== undefined) changes.email = email;
    if (phone_number !== undefined) changes.phone_number = phone_number;
    if (birth_date !== undefined) changes.birth_date = birth_date;
    if (is_active !== undefined) changes.is_active = is_active;
    if (password !== undefined) {
      changes.password_hash = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: changes },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Foydalanuvchi yangilandi",
      data: updatedUser,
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

// -------------------- Delete User --------------------
const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
    }

    return res.status(200).json({
      success: true,
      message: "Foydalanuvchi o‘chirildi",
      data: deletedUser,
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

// -------------------- Search User --------------------
const searchUser = async (req, res) => {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim() || query.length > 100) {
      return res.status(400).json({ success: false, message: "Qidiruv so‘zini tekshiring" });
    }

    const text = query.trim();
    const pattern = new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filters = [
      { first_name: pattern },
      { last_name: pattern },
      { email: pattern },
      { phone_number: pattern },
    ];
    if (/^[a-f0-9]{24}$/i.test(text)) {
      filters.push({ _id: text });
    }

    const result = filters.length ? await User.find({ $or: filters }).limit(100) : [];
    return res.json({
      success: true,
      message: result.length ? "Qidiruv natijalari" : "Foydalanuvchi topilmadi",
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

// -------------------- Login --------------------
const postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password_hash");
    const passwordMatch = user && await bcrypt.compare(password, user.password_hash);

    if (!user || !user.is_active || !passwordMatch) {
      return res.status(401).json({ success: false, message: "Email yoki parol xato" });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    return res.json({ success: true, message: "Tizimga kirdingiz", token });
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
  postRegister,
  getUsers,
  searchUser,
  getUserById,
  updateUser,
  deleteUser,
  postLogin,
};
