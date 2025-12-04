// controllers/product.c.js
import productM from "../models/product.m.js";
import categoryM from "../models/category.m.js";

const LIMIT = 8; // Số sản phẩm trên mỗi trang

export const getAllProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const offset = (page - 1) * LIMIT;

        const [products, totalProducts, categories] = await Promise.all([
            productM.findPage(LIMIT, offset),
            productM.countAll(),
            categoryM.all()
        ]);

        const totalPages = Math.ceil(totalProducts / LIMIT);

        const pagination = {
            page: page,
            totalPages: totalPages,
            url: '/products' // URL cơ sở cho trang này
        };

        // Render view 'product/products' thay vì 'home'
        res.render("product/products", {
            products,
            categories,
            pagination
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};

export const getProductById = async (req, res) => {
    // ... (Hàm này giữ nguyên) ...
    const productId = req.params.id;
    try {
        const product = await productM.one(productId);
        const categories = await categoryM.all();
        if (product) {
            res.render("product/productDetail", { product, categories });
        } else {
            res.status(404).json({ error: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch product' });
    }
};