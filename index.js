require("dotenv").config();

const dns = require("node:dns");
const servers = process.env.DNS_SERVERS ?? "8.8.8.8,8.8.4.4";

if (servers) dns.setServers(servers.split(","));

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const swaggerDocs = require("./config/swagger");

const { users } = require("./routes/userRoute");
const { addresses } = require("./routes/addressRoute");
const { categories } = require("./routes/categoryRoute");
const { brands } = require("./routes/brandRoute");
const { products } = require("./routes/productRoute");
const { tags } = require("./routes/tagRoute");
const { product_tags } = require("./routes/productTagRoute");
const { warehouses } = require("./routes/warehouseRoute");
const { inventory } = require("./routes/inventoryRoute");
const { cart_items } = require("./routes/cartItemRoute");
const { coupons } = require("./routes/couponRoute");
const { orders } = require("./routes/orderRoute");
const { order_items } = require("./routes/orderItemRoute");
const { payments } = require("./routes/paymentRoute");
const { reviews } = require("./routes/reviewRoute");

const app = express();

app.use(cors({ origin: "http://localhost:3001" }));
app.use(express.json());

swaggerDocs(app);

app.use("/users", users);
app.use("/addresses", addresses);
app.use("/categories", categories);
app.use("/brands", brands);
app.use("/products", products);
app.use("/tags", tags);
app.use("/product_tags", product_tags);
app.use("/warehouses", warehouses);
app.use("/inventory", inventory);
app.use("/cart_items", cart_items);
app.use("/coupons", coupons);
app.use("/orders", orders);
app.use("/order_items", order_items);
app.use("/payments", payments);
app.use("/reviews", reviews);

app.use((error, req, res, next) => {
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Bu ma'lumot mavjud",
    });
  }

  if (
    error.status === 400 ||
    ["CastError", "ValidationError"].includes(error.name)
  ) {
    return res.status(400).json({
      success: false,
      message: "Ma'lumotni tekshiring",
    });
  }

  console.error(error.name, error.code);

  res.status(500).json({
    success: false,
    message: "Server xatosi",
  });
});

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB();
    if (!process.env.JWT_SECRET) {
      process.env.JWT_SECRET = require("node:crypto").randomBytes(32).toString("hex");
    }

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Server is running at http://localhost:${PORT}`);
      console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.name, error.code);
    process.exitCode = 1;
  }
}

if (require.main === module) startServer();

module.exports = app;