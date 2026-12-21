const { Router } = require("express");

const addresses = Router();
const {
  postRegisterAddress,
  getAddress,
  searchAddress,
  getAddressById,
  updateAddress,
  deleteAddress
} = require("../controllers/address.controller");

// ****************************** Validation ****************************** //

const { addressValidationSchema, updateAddressValidationSchema } = require("../validation/addressValidation");
const { validateSchema, validateId } = require("../config/validate");

addresses.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Addresses
 *     description: Manzil ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /addresses/register:
 *   post:
 *     summary: Yangi manzil qo‘shish
 *     tags: [Addresses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: Foydalanuvchi yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               city:
 *                 type: string
 *                 example: Namangan
 *               district:
 *                 type: string
 *                 example: Namuna
 *               street:
 *                 type: string
 *                 example: Namuna
 *               house_number:
 *                 type: string
 *                 example: Namuna
 *               postal_code:
 *                 type: string
 *                 example: Namuna
 *               is_default:
 *                 type: boolean
 *                 example: false
 *             required:
 *             - user_id
 *             - city
 *             - street
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
addresses.post("/register", validateSchema(addressValidationSchema), postRegisterAddress);

/**
 * @swagger
 * /addresses/getAddress:
 *   get:
 *     summary: Manzillar ro‘yxatini olish
 *     tags: [Addresses]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
addresses.get("/getAddress", getAddress);

/**
 * @swagger
 * /addresses/search:
 *   get:
 *     summary: Manzilni qidirish
 *     tags: [Addresses]
 *     parameters:
 *     - name: query
 *       in: query
 *       required: true
 *       schema:
 *         type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
addresses.get("/search", searchAddress);

/**
 * @swagger
 * /addresses/{id}:
 *   get:
 *     summary: Manzilni ID orqali olish
 *     tags: [Addresses]
 *     parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
addresses.get("/:id", getAddressById);

/**
 * @swagger
 * /addresses/{id}:
 *   put:
 *     summary: Manzilni yangilash
 *     tags: [Addresses]
 *     parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: Foydalanuvchi yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               city:
 *                 type: string
 *                 example: Namangan
 *               district:
 *                 type: string
 *                 example: Namuna
 *               street:
 *                 type: string
 *                 example: Namuna
 *               house_number:
 *                 type: string
 *                 example: Namuna
 *               postal_code:
 *                 type: string
 *                 example: Namuna
 *               is_default:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
addresses.put("/:id", validateSchema(updateAddressValidationSchema), updateAddress);

/**
 * @swagger
 * /addresses/{id}:
 *   delete:
 *     summary: Manzilni o‘chirish
 *     tags: [Addresses]
 *     parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
addresses.delete("/:id", deleteAddress);

module.exports = { addresses };
