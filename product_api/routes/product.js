const express = require("express");
const ProductController = require("../controllers/ProductController");
const router = express.Router();

router.post("/api/products", (req, res) => {
ProductController.createProduct(req, res);
})
router.get("/api/products", (req, res) => {
ProductController.getAllProducts(req, res);
})
router.get("/api/products/:id", (req, res) => {
ProductController.getSingleProduct(req, res);
})
router.put("/api/products/:id", (req, res) => {
ProductController.updateProduct(req, res);
})
router.delete("/api/products/:id", (req, res) => {
ProductController.deleteProduct(req, res);
})

module.exports = router;