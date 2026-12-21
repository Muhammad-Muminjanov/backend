const { Router } = require("express");

const users = Router();

const {
  postRegister,
  getUsers,
  searchUser,
  getUserById,
  updateUser,
  deleteUser,
  postLogin,
} = require("../controllers/user.controller");

// ****************************** Validation ****************************** //


const {
  registerValidationSchema,
  updateValidationSchema,
  loginValidationSchema,
} = require("../validation/userValidation");

const {
  validateSchema,
  validateId,
} = require("../config/validate");

users.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: Foydalanuvchi ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Yangi foydalanuvchi qo‘shish
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Ali
 *               last_name:
 *                 type: string
 *                 example: Aliyev
 *               email:
 *                 type: string
 *                 example: ali@example.com
 *               phone_number:
 *                 type: string
 *                 example: '+998901234567'
 *               password:
 *                 type: string
 *                 example: Demo123!
 *               birth_date:
 *                 type: string
 *                 example: '2005-01-01'
 *               is_active:
 *                 type: boolean
 *                 example: true
 *             required:
 *               - first_name
 *               - last_name
 *               - email
 *               - phone_number
 *               - password
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
users.post(
  "/register",
  validateSchema(registerValidationSchema),
  postRegister,
);

/**
 * @swagger
 * /users/getUsers:
 *   get:
 *     summary: Foydalanuvchilar ro‘yxatini olish
 *     tags: [Users]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
users.get("/getUsers", getUsers);

/**
 * @swagger
 * /users/searchUser:
 *   get:
 *     summary: Foydalanuvchini qidirish
 *     tags: [Users]
 *     parameters:
 *       - name: query
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
users.get("/searchUser", searchUser);

/**
 * @swagger
 * /users/getUserById/{id}:
 *   get:
 *     summary: Foydalanuvchini ID orqali olish
 *     tags: [Users]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
users.get("/getUserById/:id", getUserById);

/**
 * @swagger
 * /users/updateUserById/{id}:
 *   put:
 *     summary: Foydalanuvchini yangilash
 *     tags: [Users]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Ali
 *               last_name:
 *                 type: string
 *                 example: Aliyev
 *               email:
 *                 type: string
 *                 example: ali@example.com
 *               phone_number:
 *                 type: string
 *                 example: '+998901234567'
 *               password:
 *                 type: string
 *                 example: Demo123!
 *               birth_date:
 *                 type: string
 *                 example: '2005-01-01'
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
users.put(
  "/updateUserById/:id",
  validateSchema(updateValidationSchema),
  updateUser,
);

/**
 * @swagger
 * /users/deleteUserById/{id}:
 *   delete:
 *     summary: Foydalanuvchini o‘chirish
 *     tags: [Users]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
users.delete("/deleteUserById/:id", deleteUser);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Email va parol bilan kirish
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: ali@example.com
 *               password:
 *                 type: string
 *                 example: Demo123!
 *             required:
 *               - email
 *               - password
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
users.post(
  "/login",
  validateSchema(loginValidationSchema),
  postLogin,
);

module.exports = { users };