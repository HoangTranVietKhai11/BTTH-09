// models/product.m.js
import db from './db.js';

const TABLE_NAME = 'products';

export default {
  all: async () => {
    return await db(TABLE_NAME).select('*');
  },

  one: async (id) => {
    const product = await db(TABLE_NAME).select('*').where({ id }).first();
    return product;
  },

  add: async (newProduct) => {
    const [id] = await db(TABLE_NAME).insert(newProduct).returning('id');
    return id;
  },

  _allofCategory: async (category_id) => {
    return await db(TABLE_NAME).select('*').where({ category_id: category_id });
  },

  // --- CÁC HÀM MỚI CHO PHÂN TRANG ---

  /**
   * Đếm tổng số sản phẩm
   */
  countAll: async () => {
    const result = await db(TABLE_NAME).count('* as total').first();
    // --- SỬA LỖI ---
    // Đảm bảo trả về Number, không phải String
    return parseInt(result.total); 
  },

  /**
   * Lấy sản phẩm theo trang
   */
  findPage: async (limit, offset) => {
    return await db(TABLE_NAME).select('*').limit(limit).offset(offset);
  },

  /**
   * Đếm số sản phẩm trong một danh mục
   */
  countByCategory: async (category_id) => {
    const result = await db(TABLE_NAME)
      .where({ category_id })
      .count('* as total')
      .first();
    // --- SỬA LỖI ---
    // Đảm bảo trả về Number, không phải String
    return parseInt(result.total); 
  },

  /**
   * Lấy sản phẩm theo trang của một danh mục
   */
  findPageByCategory: async (category_id, limit, offset) => {
    return await db(TABLE_NAME)
      .where({ category_id })
      .select('*')
      .limit(limit)
      .offset(offset);
  }
};