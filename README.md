# 📅 Personal Scheduler - Hệ Thống Quản Lý Lịch Trình Cá Nhân

Ứng dụng web quản lý lịch trình cá nhân được xây dựng với MERN Stack (MongoDB, Express, React, Node.js), giao diện dark theme hiện đại với Tailwind CSS.

## ✨ Tính năng chính

### 🔐 Xác thực & Phân quyền
- Đăng ký/Đăng nhập với JWT authentication
- Phân quyền Admin/User
- Upload và quản lý avatar cá nhân
- Quản lý profile người dùng

### 📋 Quản lý lịch trình
- **Danh sách**: Xem tất cả lịch trình với tìm kiếm và bộ lọc
- **Lịch tháng**: Xem lịch theo tháng với calendar view
- **Lịch tuần**: Timeline view hiển thị lịch theo tuần
- **Lịch ngày**: Chi tiết lịch trình trong ngày

### 🎯 Chức năng nâng cao
- **Tìm kiếm**: Tìm kiếm theo tiêu đề hoặc mô tả
- **Bộ lọc**: Lọc theo trạng thái, mức độ ưu tiên, danh mục
- **Thống kê**: Dashboard với biểu đồ phân tích lịch trình
- **Export**: Xuất dữ liệu ra PDF hoặc CSV với lọc theo khoảng thời gian
- **Công việc lặp lại**: Hỗ trợ lịch hàng ngày, tuần, tháng

### 📊 Thuộc tính lịch trình
- Tiêu đề và mô tả chi tiết
- Thời gian bắt đầu và kết thúc
- Mức độ ưu tiên: Cao, Trung bình, Thấp
- Trạng thái: Chưa hoàn thành, Đang thực hiện, Đã hoàn thành
- Danh mục: Công việc, Cá nhân, Học tập, Sức khỏe
- Tags tùy chỉnh

### 👨‍💼 Admin Panel
- Quản lý người dùng
- Thống kê hệ thống
- Khóa/Mở khóa tài khoản

## 🛠️ Công nghệ sử dụng

### Backend
- **Node.js** v18+ - JavaScript runtime
- **Express.js** v4.18.2 - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** v8.0.0 - ODM cho MongoDB
- **JWT** - Authentication
- **Bcrypt** - Mã hóa mật khẩu
- **Multer** - Upload file
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** v19.2.0 - UI library
- **Vite** v7.2.4 - Build tool
- **React Router DOM** v7.9.6 - Routing
- **Tailwind CSS** v4 - Styling (Dark theme)
- **Axios** v1.6.2 - HTTP client
- **Recharts** v3.5.0 - Biểu đồ thống kê
- **jsPDF** v3.0.4 - Export PDF
- **date-fns** v4.1.0 - Date utilities
- **React Toastify** v11.0.5 - Notifications

## 📁 Cấu trúc dự án

```
personal-scheduler/
├── backend/                    # Server-side code
│   ├── controllers/           # Request handlers
│   ├── middleware/            # Auth, error handling
│   ├── models/                # Mongoose models
│   ├── routes/                # API routes
│   ├── uploads/avatars/       # User avatars
│   ├── utils/                 # Utilities
│   ├── server.js              # Entry point
│   ├── seedAdmin.js           # Seed admin account
│   └── seedData.js            # Seed sample data
│
├── frontend/                   # Client-side code
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── AddScheduleButton.jsx
│   │   │   ├── Calendar.jsx
│   │   │   ├── DayView.jsx
│   │   │   ├── ExportButton.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── ScheduleForm.jsx
│   │   │   ├── ScheduleList.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   └── WeekView.jsx
│   │   ├── context/           # React Context
│   │   │   ├── AuthContext.jsx
│   │   │   └── AuthContextDefinition.js
│   │   ├── hooks/             # Custom hooks
│   │   │   └── useAuth.js
│   │   ├── pages/             # Page components
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── Admin/
│   │   │   │   └── UserManagement.jsx
│   │   │   ├── CalendarPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DayViewPage.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── StatsPage.jsx
│   │   │   └── WeekViewPage.jsx
│   │   ├── services/          # API services
│   │   │   └── api.js
│   │   ├── utils/             # Helper functions
│   │   │   └── helpers.js
│   │   ├── App.jsx            # Root component
│   │   └── main.jsx           # Entry point
│   └── package.json
│
└── README.md
```

## 🚀 Cài đặt và chạy

### Yêu cầu
- Node.js v18 trở lên
- MongoDB (local hoặc MongoDB Atlas)
- npm hoặc yarn

### 1. Clone repository
```bash
git clone <repository-url>
cd personal-scheduler
```

### 2. Cài đặt Backend
```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/personal_scheduler
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 3. Cài đặt Frontend
```bash
cd ../frontend
npm install
```

### 4. Seed dữ liệu mẫu (tùy chọn)

Tạo tài khoản admin:
```bash
cd ../backend
node seedAdmin.js
```

Tạo dữ liệu mẫu (users và schedules):
```bash
node seedData.js
```

### 5. Chạy ứng dụng

**Backend** (Terminal 1):
```bash
cd backend
npm run dev
# Server chạy tại http://localhost:5000
```

**Frontend** (Terminal 2):
```bash
cd frontend
npm run dev
# App chạy tại http://localhost:3000
```

## 👤 Tài khoản mẫu

### Admin
- Email: `admin@scheduler.com`
- Password: `admin123456`

### Users
- **User 1**: `user1@scheduler.com` / `user123456`
- **User 2**: `user2@scheduler.com` / `user123456`

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register      # Đăng ký
POST   /api/auth/login         # Đăng nhập
GET    /api/auth/me            # Lấy thông tin user
PUT    /api/auth/profile       # Cập nhật profile
POST   /api/auth/avatar        # Upload avatar
```

### Schedules
```
GET    /api/schedules          # Lấy tất cả lịch trình
GET    /api/schedules/:id      # Lấy lịch trình theo ID
POST   /api/schedules          # Tạo lịch trình mới
PUT    /api/schedules/:id      # Cập nhật lịch trình
DELETE /api/schedules/:id      # Xóa lịch trình
GET    /api/schedules/stats/dashboard  # Thống kê dashboard
```

### Admin (yêu cầu role admin)
```
GET    /api/admin/users        # Lấy danh sách users
PUT    /api/admin/users/:id    # Cập nhật user (khóa/mở khóa)
DELETE /api/admin/users/:id    # Xóa user
GET    /api/admin/stats        # Thống kê hệ thống
```

## 🎨 Giao diện

- **Dark theme** với màu vàng làm accent (yellow-600/700/800)
- **Responsive design** hoạt động tốt trên mobile và desktop
- **Modern UI** với animations và transitions mượt mà
- **Intuitive UX** với notifications và loading states

## 🔒 Bảo mật

- ✅ Mật khẩu được hash với bcrypt
- ✅ JWT authentication với token expiry
- ✅ Protected routes trên cả frontend và backend
- ✅ Input validation và sanitization
- ✅ CORS configuration
- ✅ Error handling middleware

## 📝 Tính năng đặc biệt

### Export dữ liệu
- Export sang PDF với table format (bỏ dấu tiếng Việt)
- Export sang CSV với full Unicode support
- Lọc theo khoảng thời gian tùy chỉnh

### Công việc lặp lại
- Hàng ngày (daily)
- Hàng tuần (weekly)
- Hàng tháng (monthly)
- Tùy chọn ngày kết thúc hoặc lặp vô thời hạn

### Thống kê & Biểu đồ
- Biểu đồ cột theo danh mục
- Biểu đồ tròn theo trạng thái
- Timeline theo ngày
- Cards hiển thị số liệu tổng quan

## 🐛 Known Issues & Solutions

### PDF Export không hiển thị tiếng Việt
- **Giải pháp**: Đã implement hàm `removeVietnameseAccents()` để convert text sang không dấu khi export PDF

### MongoDB Connection Issues
- Đảm bảo MongoDB service đang chạy (local) hoặc whitelist IP (Atlas)
- Kiểm tra connection string trong `.env`

## 🚧 Roadmap

- [ ] Push notifications cho lịch sắp tới
- [ ] Dark/Light theme toggle
- [ ] Multiple language support
- [ ] Mobile app (React Native)
- [ ] Calendar sync (Google Calendar, Outlook)
- [ ] Collaborative schedules

## 👨‍💻 Development

### Build cho production

**Backend**:
```bash
cd backend
npm start
```

**Frontend**:
```bash
cd frontend
npm run build
npm run preview
```

### Linting
```bash
cd frontend
npm run lint
```

## 📄 License

ISC

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Phát triển bởi**: Personal Scheduler Team  
**Phiên bản**: 1.0.0  
**Cập nhật**: November 2025
