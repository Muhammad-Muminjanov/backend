const validateSchema = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, message: error.details[0].message });
  }
  req.body = value;
  next();
};

const validateId = (req, res, next, id) => {
  if (!/^[a-f0-9]{24}$/i.test(id)) {
    return res.status(400).json({ success: false, message: "ID xato" });
  }
  next();
};

module.exports = { validateSchema, validateId };
