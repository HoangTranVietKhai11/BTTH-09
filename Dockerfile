# 1. Chọn Base Image (Nền tảng): Node.js bản nhẹ (Alpine) [cite: 78]
FROM node:18-alpine 

# 2. Tạo thư mục làm việc trong Container [cite: 79]
WORKDIR /app 

# 3. Copy file định nghĩa thư viện trước (để tận dụng Cache) [cite: 80]
COPY package*.json ./ 

# 4. Cài đặt thư viện (Dependencies) [cite: 81]
RUN npm install

# 5. Copy toàn bộ source code vào trong Container [cite: 82]
# (Lệnh này sẽ bỏ qua những file đã liệt kê trong .dockerignore) [cite: 83]
COPY . . 
# 6. Khai báo port mà ứng dụng sẽ chạy (chỉ để document) [cite: 85]
EXPOSE 3000 

# 7. Lệnh mặc định để chạy ứng dụng khi container khởi động [cite: 86]
CMD ["npm", "start"] 