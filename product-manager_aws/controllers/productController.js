const Product = require("../models/productModel");
const imageHelper = require("../helpers/imageHelper");
const searchHelper = require("../helpers/searchHelper");

const ITEMS_PER_PAGE = 2;

exports.listProducts = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const page = parseInt(req.query.page) || 1;
        
        let products = await Product.getAll();

        // Fuzzy search
        if (keyword) {
            products = products.filter(p =>
                searchHelper.fuzzyMatch(p.name, keyword)
            );
        }

        // Paginate
        const pagination = searchHelper.paginate(products, page, ITEMS_PER_PAGE);

        res.render("products/index", {
            products: pagination.items,
            keyword,
            currentPage: pagination.currentPage,
            totalPages: pagination.totalPages,
            hasNext: pagination.hasNext,
            hasPrev: pagination.hasPrev
        });
    } catch (error) {
        console.error("Error loading products:", error);
        res.render("products/index", {
            products: [],
            keyword: "",
            currentPage: 1,
            totalPages: 0,
            hasNext: false,
            hasPrev: false
        });
    }
};

exports.showAddForm = (req, res) => {
    res.render("products/add", { error: null });
};

exports.addProduct = async (req, res) => {
    try {
        const { ID, name, price, quantity } = req.body;

        // Validation
        if (!ID?.trim()) {
            return res.render("products/add", { error: "ID is required" });
        }

        if (!name?.trim()) {
            return res.render("products/add", { error: "Name is required" });
        }

        const priceNum = parseFloat(price);
        if (isNaN(priceNum) || priceNum <= 0) {
            return res.render("products/add", { error: "Price must be greater than 0" });
        }

        const quantityNum = parseInt(quantity);
        if (isNaN(quantityNum) || quantityNum < 0) {
            return res.render("products/add", { error: "Quantity must be 0 or greater" });
        }

        // Upload image or use default
        let imageUrl = imageHelper.getDefaultImage();

        if (req.file) {
            if (!req.file.mimetype.startsWith("image/")) {
                return res.render("products/add", { error: "Only image files are allowed" });
            }
            imageUrl = await imageHelper.uploadImageToS3(req.file);
        }

        await Product.create({
            ID: ID.trim(),
            name: name.trim(),
            image: imageUrl,
            price: priceNum,
            quantity: quantityNum
        });

        res.redirect("/");
    } catch (error) {
        console.error("Error adding product:", error);
        res.render("products/add", { error: "Failed to add product. Please try again." });
    }
};

exports.showEditForm = async (req, res) => {
    try {
        const product = await Product.getById(req.params.id);

        if (!product) {
            return res.send("Product not found");
        }

        res.render("products/edit", { product, error: null });
    } catch (error) {
        console.error("Error loading product:", error);
        res.send("Failed to load product");
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { ID, name, price, quantity, oldImage } = req.body;

        // Validation
        if (!name?.trim()) {
            const product = await Product.getById(ID);
            return res.render("products/edit", { product, error: "Name is required" });
        }

        const priceNum = parseFloat(price);
        if (isNaN(priceNum) || priceNum <= 0) {
            const product = await Product.getById(ID);
            return res.render("products/edit", { product, error: "Price must be greater than 0" });
        }

        const quantityNum = parseInt(quantity);
        if (isNaN(quantityNum) || quantityNum < 0) {
            const product = await Product.getById(ID);
            return res.render("products/edit", { product, error: "Quantity must be 0 or greater" });
        }

        let imageUrl = oldImage;

        // If new image uploaded
        if (req.file) {
            if (!req.file.mimetype.startsWith("image/")) {
                const product = await Product.getById(ID);
                return res.render("products/edit", { product, error: "Only image files are allowed" });
            }

            // Upload new image
            imageUrl = await imageHelper.uploadImageToS3(req.file);

            // Delete old image from S3 (only if it's not default image)
            if (oldImage && !oldImage.startsWith('data:')) {
                await imageHelper.deleteImageFromS3(oldImage);
            }
        }

        await Product.update({
            ID,
            name: name.trim(),
            image: imageUrl,
            price: priceNum,
            quantity: quantityNum
        });

        res.redirect("/");
    } catch (error) {
        console.error("Error updating product:", error);
        res.send("Update failed. Please try again.");
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.getById(req.params.id);
        
        if (product) {
            // Delete image from S3 (only if it's not default image)
            if (product.image && !product.image.startsWith('data:')) {
                await imageHelper.deleteImageFromS3(product.image);
            }
            
            await Product.delete(req.params.id);
        }
        
        res.redirect("/");
    } catch (error) {
        console.error("Error deleting product:", error);
        res.send("Delete failed. Please try again.");
    }
};