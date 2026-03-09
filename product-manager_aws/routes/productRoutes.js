const express = require("express");
const router = express.Router();
const multer = require("multer");
const productController = require("../controllers/productController");

// Configure multer 
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    }
});

// Routes
router.get("/", productController.listProducts);
router.get("/add", productController.showAddForm);
router.post("/add", upload.single("image"), productController.addProduct);
router.get("/edit/:id", productController.showEditForm);
router.post("/edit", upload.single("image"), productController.updateProduct);
router.get("/delete/:id", productController.deleteProduct);

module.exports = router;