import { Product } from "./product.model.js";

export const createProduct = async (data, userId) => {
    const product = await Product.create({
        ...data,
        createdBy: userId
    });

    return product;
};

// export const getProducts = async (query) => {
//     const page = Number(query.page) || 1;
//     const limit = Number(query.limit) || 5;

//     const skip = (page - 1) * limit;

//     const products = await Product.find()
//         .skip(skip)
//         .limit(limit)
//         .sort({ createdAt: -1 });

//     return products;
// };


//updated ading sear function and filter 
//api GET: /api/products
///Frontend will ask:products?search=iphone&category=electronics&minPrice=500&page=1&limit=5
export const getProducts = async (query) => {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 5;
    const skip = (page - 1) * limit;

    // 🔍 Build filter object
    const filter = {};

    // Search (name)
    if (query.search) {
        filter.name = { $regex: query.search, $options: "i" };
    }

    // Category filter
    if (query.category) {
        filter.category = query.category;
    }

    // Price filter
    if (query.minPrice || query.maxPrice) {
        filter.price = {};
        if (query.minPrice) filter.price.$gte = Number(query.minPrice);
        if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
    }

    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

    return {
        total,
        page,
        limit,
        products
    };
};

// ✅ UPDATE

export const updateProduct = async (productId, data, user) =>{
    const product = await Product.findById(productId);

    if(!product) {
        throw new ApiError(404,"product not founnd");
    }

    if(
        product.createdBy.toString() !== user.id &&
        user.role !== "admin"
    ) {
        throw new ApiError(403,"not allowed to update thsi product");
    }

    Object.assign(product, data);
    await product.save();

    return product;
};

// delete
export const deleteProduct = async(productId, user) =>{
    const product = await product.findById(productId);

    if(!product) {
        throw new ApiError(404,"product not found");
    }

    if(
        product.createdBy.toString() !== user.id &&
        user.role !== "admin"
    ) {
        throw new ApiError(403,"Not allowed to delete this product");
    }

    await product.deleteOne();

    return {message:"product delted successfully"};
};
