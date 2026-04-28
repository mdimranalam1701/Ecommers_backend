import { createProduct, getProducts } from "./product.service.js";

export const create = async (req, res) => {
    try {

        const imageUrl = req.file?.path;//from cloudinary

        
         const product = await createProduct(
            { ...req.body, image: imageUrl },
            req.user.id
        );

        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getAll = async (req, res) => {
    const data = await getProducts(req.query);
    res.json(data);
};



// 🔍 Search
// GET /api/products?search=iphone
// 🎯 Category Filter
// GET /api/products?category=electronics
// 💰 Price Filter
// GET /api/products?minPrice=500&maxPrice=1500
// 📄 Pagination
// GET /api/products?page=2&limit=3
//🔥 Combined Query (IMPORTANT)
//GET /api/products?search=iphone&category=electronics&minPrice=500&page=1&limit=5