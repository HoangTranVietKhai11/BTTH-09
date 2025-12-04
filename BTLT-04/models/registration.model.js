const fs = require('fs/promises'); // Sử dụng fs/promises [cite: 231]
const path = require('path');

const dataPath = path.join(__dirname, '../data.json');

// Model
const Registration = {
    // Hàm lấy tất cả dữ liệu
    getAll: async () => {
        try {
            const data = await fs.readFile(dataPath, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return []; // Nếu file rỗng hoặc lỗi thì trả về mảng rỗng
        }
    },

    // Hàm thêm dữ liệu mới
    add: async (registrationData) => {
        // 1. Lấy tất cả dữ liệu cũ
        const allData = await Registration.getAll();
        
        // 2. Thêm dữ liệu mới vào
        allData.push(registrationData);

        // 3. Ghi đè lại file
        await fs.writeFile(dataPath, JSON.stringify(allData, null, 2));
    }
};

module.exports = Registration;