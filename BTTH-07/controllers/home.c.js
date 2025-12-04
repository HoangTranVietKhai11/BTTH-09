// controllers/home.c.js
import categoryM from "../models/category.m.js";
import productM from "../models/product.m.js";

const LIMIT = 8; 

export const getAllProductsAndCategories = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const offset = (page - 1) * LIMIT;

        // 1. Lấy dữ liệu như bình thường
        const [products, totalProducts, categories] = await Promise.all([
            productM.findPage(LIMIT, offset),
            productM.countAll(),
            categoryM.all()
        ]);

        const totalPages = Math.ceil(totalProducts / LIMIT);
        
        const pagination = {
            page: page,
            totalPages: totalPages,
            url: '/' 
        };

        // 2. KIỂM TRA AJAX
        if (req.query.ajax === 'true') {
            // --- XỬ LÝ AJAX ---
            // Render 2 partials thành chuỗi HTML
            const [productsHtml, paginationHtml] = await Promise.all([
                renderPartial(res, 'partials/products', { products }),
                renderPartial(res, 'partials/pagination', { pagination })
            ]);

            // Gửi JSON chứa HTML về
            res.json({
                productsHtml,
                paginationHtml
            });

        } else {
            // --- XỬ LÝ TẢI TRANG BÌNH THƯỜNG ---
            res.render("product/list", { // Render view container mới
                products,
                categories,
                pagination
            });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch data' });
    }
};

/**
 * Hàm tiện ích để render partial thành chuỗi (async)
 */
function renderPartial(res, view, data) {
    return new Promise((resolve, reject) => {
        res.app.render(view, data, (err, html) => {
            if (err) reject(err);
            resolve(html);
        });
    });
}