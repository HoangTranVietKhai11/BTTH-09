// controllers/category.c.js
import categoryM from "../models/category.m.js";
import productM from "../models/product.m.js";

const LIMIT = 8; // Số sản phẩm trên mỗi trang

export const getAllProductsOfCategory = async (req, res) => {
    try {
        const categoryTitle = req.params.category;
        const page = parseInt(req.query.page) || 1;
        const offset = (page - 1) * LIMIT;

        const categories = await categoryM.all();
        // Sửa: Dùng 'title' thay vì 'name' (dựa trên schema và seed data)
        const currentCategory = categories.find(c => c.title === categoryTitle);

        if (!currentCategory) {
            return res.status(404).json({ error: 'Category not found' });
        }

        currentCategory.current = true;
        const categoryId = currentCategory.id;

        const [products, totalProducts] = await Promise.all([
            productM.findPageByCategory(categoryId, LIMIT, offset),
            productM.countByCategory(categoryId)
        ]);

        const totalPages = Math.ceil(totalProducts / LIMIT);

        const pagination = {
            page: page,
            totalPages: totalPages,
            url: `/categories/${categoryTitle}` // URL cơ sở cho trang này
        };

        res.render("product/products", {
            products,
            categories,
            pagination
        });

    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch category products' });
    }
};