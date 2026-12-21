const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: { title: "Express API with Swagger", description: "Online Store API", version: "1.0.0" },
    servers: [{ url: "/" }],
  },
  apis: [(__dirname + "/../routes/*.js").replaceAll("\\", "/")],
  failOnErrors: true,
};

const swaggerSpec = swaggerJsdoc(options);

const swaggerDocs = (app) => {
  app.get("/openapi.json", (req, res) => res.json(swaggerSpec));
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

module.exports = swaggerDocs;
