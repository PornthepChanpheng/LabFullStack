# User Management System

ระบบจัดการผู้ใช้งาน Fullstack — React + Node.js/Express + MySQL

---

## โครงสร้างโปรเจกต์

```
user-management/
├── backend/
│   ├── config/db.js        ← เชื่อมต่อ MySQL (connection pool)
│   ├── routes/users.js     ← CRUD API สำหรับผู้ใช้งาน
│   ├── routes/groups.js    ← CRUD API สำหรับกลุ่ม
│   ├── server.js           ← Express entry point
│   ├── database.sql        ← สคริปต์สร้าง DB และข้อมูลตัวอย่าง
│   ├── .env.example        ← ตัวอย่าง environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/axios.js            ← Axios instance
    │   ├── components/
    │   │   ├── Sidebar.jsx         ← Navigation sidebar
    │   │   └── Modal.jsx           ← Reusable modal popup
    │   ├── pages/
    │   │   ├── Users.jsx           ← หน้าจัดการผู้ใช้งาน
    │   │   └── Groups.jsx          ← หน้าจัดการกลุ่ม
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── index.html
    └── package.json
```

---

## ขั้นตอนการติดตั้ง

### 1. สร้าง Database

เปิด MySQL แล้วรัน:
```bash
mysql -u root -p < backend/database.sql
```

หรือเปิดไฟล์ `backend/database.sql` ใน MySQL Workbench แล้วกด Execute

### 2. ตั้งค่า Backend

```bash
cd backend

# คัดลอกไฟล์ .env
cp .env.example .env

# แก้ไข .env ให้ตรงกับ MySQL ของคุณ
# DB_PASSWORD=รหัสผ่าน MySQL ของคุณ

# ติดตั้ง dependencies
npm install

# รัน development server
npm run dev
```

Backend จะรันที่ `http://localhost:5000`

### 3. ตั้งค่า Frontend

```bash
cd frontend

# ติดตั้ง dependencies
npm install

# รัน development server
npm run dev
```

Frontend จะรันที่ `http://localhost:5173`

---

## API Endpoints

### Groups `/api/groups`
| Method | Path | คำอธิบาย |
|--------|------|---------|
| GET    | `/api/groups` | ดึงกลุ่มทั้งหมด |
| GET    | `/api/groups/search?q=` | ค้นหากลุ่ม |
| POST   | `/api/groups` | เพิ่มกลุ่มใหม่ |
| PUT    | `/api/groups/:id` | แก้ไขกลุ่ม |
| DELETE | `/api/groups/:id` | ลบกลุ่ม |

### Users `/api/users`
| Method | Path | คำอธิบาย |
|--------|------|---------|
| GET    | `/api/users` | ดึงผู้ใช้งานทั้งหมด (JOIN กับ groups) |
| GET    | `/api/users/search?q=` | ค้นหาผู้ใช้งาน |
| POST   | `/api/users` | เพิ่มผู้ใช้งานใหม่ (hash password อัตโนมัติ) |
| PUT    | `/api/users/:id` | แก้ไขผู้ใช้งาน |
| DELETE | `/api/users/:id` | ลบผู้ใช้งาน |

---

## ข้อมูลตัวอย่าง

หลัง setup DB จะมีข้อมูลตัวอย่าง:
- กลุ่ม: Administrator, Manager, Staff
- ผู้ใช้: admin, manager1, staff1
- รหัสผ่านทุกคน: `password123`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, Vite |
| Backend | Node.js, Express 4 |
| Database | MySQL 8 |
| Security | bcryptjs (password hashing) |
