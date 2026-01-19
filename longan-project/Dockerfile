# ใช้ Node.js แทน Nginx
FROM node:18-alpine

# สร้างโฟลเดอร์สำหรับงาน
WORKDIR /app

# ก๊อปปี้ไฟล์โปรเจกต์ทั้งหมดเข้า Container
COPY . .

# ติดตั้ง Library (Express, Cors)
RUN npm install express cors

# เปิดพอร์ต 3000 ตามที่เขียนใน service.js
EXPOSE 3000

# สั่งให้รันไฟล์ service.js
CMD ["node", "service.js"]