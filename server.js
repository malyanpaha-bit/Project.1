
const express = require("express");
const session = require("express-session");
const path = require("path");
const { PRODUCTS } = require("../js/products.js");
const app = express();
const PORT = 8002;
const projectDir = path.join(__dirname, "..");
app.use(express.json());
app.use(
  session({
    secret: "shopco-local-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax"
    }
  })
);
app.get("/api/products", (req, res) => {
  res.json({
    ok: true,
    data: PRODUCTS
  });
});
app.get("/api/products/:id", (req, res) => {
  const product = PRODUCTS.find(
    item => item.id === Number(req.params.id)
  );
  if (!product) {
    return res.status(404).json({
      ok: false,
      error: "Product not found"
    });
  }
  res.json({
    ok: true,
    data: product
  });
});
app.get("/api/status", (req, res) => {
  res.json({
    ok: true,
    message: "Shop.co server is running!"
  });
});
app.get("/", (req, res) => {
  res.sendFile(path.join(projectDir, "index.html"));
});
app.use(express.static(projectDir));
app.listen(PORT, () => {
  console.log(`Shop.co server: http://localhost:${PORT}`);
});
