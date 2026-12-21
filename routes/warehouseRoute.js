const { Router } = require("express");

const warehouses = Router();
const {
  postRegisterWarehouse,
  getWarehouse,
  searchWarehouse,
  getWarehouseById,
  updateWarehouse,
  deleteWarehouse
} = require("../controllers/warehouse.controller");

// ****************************** Validation ****************************** //

const { warehouseValidationSchema, updateWarehouseValidationSchema } = require("../validation/warehouseValidation");
const { validateSchema, validateId } = require("../config/validate");

warehouses.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Warehouses
 *     description: Ombor ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /warehouses/register:
 *   post:
 *     summary: Yangi ombor qo‘shish
 *     tags: [Warehouses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Laptop
 *               city:
 *                 type: string
 *                 example: Namangan
 *               address:
 *                 type: string
 *                 example: Namuna
 *               phone_number:
 *                 type: string
 *                 example: '+998901234567'
 *             required:
 *             - name
 *             - city
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
warehouses.post("/register", validateSchema(warehouseValidationSchema), postRegisterWarehouse);

/**
 * @swagger
 * /warehouses/getWarehouse:
 *   get:
 *     summary: Omborlar ro‘yxatini olish
 *     tags: [Warehouses]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
warehouses.get("/getWarehouse", getWarehouse);

/**
 * @swagger
 * /warehouses/search:
 *   get:
 *     summary: Omborni qidirish
 *     tags: [Warehouses]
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
warehouses.get("/search", searchWarehouse);

/**
 * @swagger
 * /warehouses/{id}:
 *   get:
 *     summary: Omborni ID orqali olish
 *     tags: [Warehouses]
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
warehouses.get("/:id", getWarehouseById);

/**
 * @swagger
 * /warehouses/{id}:
 *   put:
 *     summary: Omborni yangilash
 *     tags: [Warehouses]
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
 *               name:
 *                 type: string
 *                 example: Laptop
 *               city:
 *                 type: string
 *                 example: Namangan
 *               address:
 *                 type: string
 *                 example: Namuna
 *               phone_number:
 *                 type: string
 *                 example: '+998901234567'
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
warehouses.put("/:id", validateSchema(updateWarehouseValidationSchema), updateWarehouse);

/**
 * @swagger
 * /warehouses/{id}:
 *   delete:
 *     summary: Omborni o‘chirish
 *     tags: [Warehouses]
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
warehouses.delete("/:id", deleteWarehouse);

module.exports = { warehouses };
