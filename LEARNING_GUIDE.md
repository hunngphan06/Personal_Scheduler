# 📚 Hướng Dẫn Tìm Hiểu Project Personal Scheduler

Tài liệu này hướng dẫn bạn thứ tự tìm hiểu từng file trong project một cách logic và hiệu quả nhất.

---

## 🎯 Tổng Quan Lộ Trình

```
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 1: Hiểu tổng quan project (30 phút)                      │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 2: Backend - Database & Models (1 giờ)                   │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 3: Backend - Authentication (1.5 giờ)                    │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 4: Backend - Business Logic (1.5 giờ)                    │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 5: Frontend - Cấu trúc & Setup (45 phút)                 │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 6: Frontend - State Management (1 giờ)                   │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 7: Frontend - Pages (2 giờ)                              │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 8: Frontend - Components (2 giờ)                         │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 9: Tổng hợp & Chạy thử (1 giờ)                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📋 Mục Lục Chi Tiết

- [Phase 1: Hiểu Tổng Quan Project](#phase-1-hiểu-tổng-quan-project)
- [Phase 2: Backend - Database & Models](#phase-2-backend---database--models)
- [Phase 3: Backend - Authentication](#phase-3-backend---authentication)
- [Phase 4: Backend - Business Logic](#phase-4-backend---business-logic)
- [Phase 5: Frontend - Cấu Trúc & Setup](#phase-5-frontend---cấu-trúc--setup)
- [Phase 6: Frontend - State Management](#phase-6-frontend---state-management)
- [Phase 7: Frontend - Pages](#phase-7-frontend---pages)
- [Phase 8: Frontend - Components](#phase-8-frontend---components)
- [Phase 9: Tổng Hợp & Chạy Thử](#phase-9-tổng-hợp--chạy-thử)

---

## Phase 1: Hiểu Tổng Quan Project

> **Mục tiêu**: Nắm được project làm gì, công nghệ sử dụng, cấu trúc thư mục

### 📁 Thứ tự đọc:

| # | File | Nội dung cần hiểu | Thời gian |
|---|------|-------------------|-----------|
| 1 | `README.md` | Tổng quan tính năng, công nghệ, cấu trúc project | 10 phút |
| 2 | `backend/package.json` | Dependencies backend: express, mongoose, jwt, bcrypt... | 5 phút |
| 3 | `frontend/package.json` | Dependencies frontend: react, axios, recharts, jspdf... | 5 phút |
| 4 | `DIAGRAMS.md` | Xem sơ đồ tổng quan kiến trúc, data flow | 10 phút |

### ✅ Checklist Phase 1:
- [ ] Hiểu project là ứng dụng quản lý lịch trình cá nhân
- [ ] Biết stack: MongoDB + Express + React + Node.js (MERN)
- [ ] Nắm được cấu trúc thư mục backend và frontend
- [ ] Biết các tính năng chính: CRUD schedule, auth, admin panel

---

## Phase 2: Backend - Database & Models

> **Mục tiêu**: Hiểu cấu trúc dữ liệu, các entity và quan hệ

### 📁 Thứ tự đọc:

| # | File | Nội dung cần hiểu | Thời gian |
|---|------|-------------------|-----------|
| 1 | `backend/models/User.js` | Schema User, các fields, validation, password hashing | 20 phút |
| 2 | `backend/models/Schedule.js` | Schema Schedule, các fields, enum values, indexes | 20 phút |
| 3 | `backend/seedAdmin.js` | Cách tạo admin account mặc định | 10 phút |
| 4 | `backend/seedData.js` | Cách tạo dữ liệu mẫu | 10 phút |

### 🔍 Điểm cần chú ý trong `User.js`:

```javascript
// 1. Schema definition với validation
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, match: /regex/ },
  password: { type: String, select: false }, // Không trả về khi query
  role: { type: String, enum: ['user', 'admin'] },
  isActive: { type: Boolean, default: true }
});

// 2. Pre-save hook - hash password
userSchema.pre('save', async function(next) {
  // Hash password với bcrypt trước khi lưu
});

// 3. Instance method - so sánh password
userSchema.methods.comparePassword = async function(candidatePassword) {
  // So sánh password đã hash
};
```

### 🔍 Điểm cần chú ý trong `Schedule.js`:

```javascript
// 1. Reference đến User
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }

// 2. Enum values cho priority, status
priority: { type: String, enum: ['Thấp', 'Trung bình', 'Cao'] }
status: { type: String, enum: ['Chưa hoàn thành', 'Đang thực hiện', 'Đã hoàn thành'] }

// 3. Text index cho tìm kiếm
scheduleSchema.index({ title: 'text', description: 'text' });
```

### ✅ Checklist Phase 2:
- [ ] Hiểu User schema: name, email, password (hashed), role, isActive
- [ ] Hiểu Schedule schema: title, description, startTime, endTime, priority, status, category, tags
- [ ] Hiểu quan hệ: 1 User có nhiều Schedules
- [ ] Hiểu pre-save hook để hash password
- [ ] Hiểu text index cho full-text search

---

## Phase 3: Backend - Authentication

> **Mục tiêu**: Hiểu luồng xác thực JWT, middleware bảo vệ route

### 📁 Thứ tự đọc:

| # | File | Nội dung cần hiểu | Thời gian |
|---|------|-------------------|-----------|
| 1 | `backend/utils/tokenUtils.js` | Cách tạo và verify JWT token | 15 phút |
| 2 | `backend/middleware/auth.js` | Middleware protect và admin | 20 phút |
| 3 | `backend/controllers/authController.js` | Logic register, login, profile | 30 phút |
| 4 | `backend/routes/authRoutes.js` | Định nghĩa các API endpoints auth | 10 phút |
| 5 | `backend/middleware/upload.js` | Cấu hình multer upload avatar | 15 phút |

### 🔍 Luồng Authentication:

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Client     │───▶│  /api/auth   │───▶│  Controller  │
│  (React)     │    │   /login     │    │   login()    │
└──────────────┘    └──────────────┘    └──────────────┘
                                               │
                    ┌──────────────────────────┘
                    ▼
        ┌───────────────────────┐
        │  1. Tìm user by email │
        │  2. So sánh password  │
        │  3. Check isActive    │
        │  4. Generate JWT      │
        │  5. Return token+user │
        └───────────────────────┘
```

### 🔍 Điểm cần chú ý trong `auth.js` middleware:

```javascript
// protect middleware - Bảo vệ routes cần đăng nhập
export const protect = async (req, res, next) => {
  // 1. Lấy token từ header: Authorization: Bearer <token>
  // 2. Verify token
  // 3. Tìm user từ token
  // 4. Check user active
  // 5. Gán req.user = user
  // 6. next()
};

// admin middleware - Chỉ cho admin
export const admin = (req, res, next) => {
  // Check req.user.role === 'admin'
};
```

### ✅ Checklist Phase 3:
- [ ] Hiểu cách tạo JWT token với secret key và expiration
- [ ] Hiểu cách verify JWT token
- [ ] Hiểu middleware protect: extract token → verify → find user → attach to req
- [ ] Hiểu middleware admin: check role
- [ ] Hiểu luồng register: validate → check email exists → hash password → create user → generate token
- [ ] Hiểu luồng login: find user → compare password → check active → generate token

---

## Phase 4: Backend - Business Logic

> **Mục tiêu**: Hiểu logic xử lý CRUD schedules và admin functions

### 📁 Thứ tự đọc:

| # | File | Nội dung cần hiểu | Thời gian |
|---|------|-------------------|-----------|
| 1 | `backend/routes/scheduleRoutes.js` | Các API endpoints cho schedules | 10 phút |
| 2 | `backend/controllers/scheduleController.js` | Logic CRUD, search, stats | 40 phút |
| 3 | `backend/routes/adminRoutes.js` | Các API endpoints cho admin | 10 phút |
| 4 | `backend/controllers/adminController.js` | Logic quản lý users | 30 phút |
| 5 | `backend/server.js` | Entry point, cấu hình Express, kết nối MongoDB | 15 phút |

### 🔍 Điểm cần chú ý trong `scheduleController.js`:

```javascript
// 1. getAllSchedules - Với filtering
const { startDate, endDate, status, priority } = req.query;
let query = { user: req.user.id }; // Chỉ lấy của user hiện tại

// 2. CRUD đều check ownership
{ _id: req.params.id, user: req.user.id } // Đảm bảo chỉ sửa/xóa của mình

// 3. getDashboardStats - Aggregation
const categories = await Schedule.aggregate([
  { $match: { user: new mongoose.Types.ObjectId(userId) } },
  { $group: { _id: '$category', count: { $sum: 1 } } }
]);
```

### 🔍 Điểm cần chú ý trong `adminController.js`:

```javascript
// 1. Phân trang
const { page = 1, limit = 10 } = req.query;
.skip((page - 1) * limit).limit(limit);

// 2. Bảo vệ - Không tự thao tác với chính mình
if (req.user._id.toString() === req.params.id) {
  return res.status(400).json({ message: 'Không thể...' });
}
```

### 🔍 Điểm cần chú ý trong `server.js`:

```javascript
// 1. Middleware setup
app.use(cors());           // Cross-origin
app.use(express.json());   // Parse JSON body
app.use('/uploads', express.static(...)); // Serve static files

// 2. MongoDB connection
mongoose.connect(process.env.MONGODB_URI);

// 3. Routes mounting
app.use('/api/auth', authRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/admin', adminRoutes);
```

### ✅ Checklist Phase 4:
- [ ] Hiểu CRUD operations cho schedules
- [ ] Hiểu cách filter theo query params
- [ ] Hiểu full-text search với $text
- [ ] Hiểu aggregation cho thống kê
- [ ] Hiểu admin operations: list, toggle status, change role, delete
- [ ] Hiểu cách bảo vệ admin khỏi tự thao tác với mình
- [ ] Hiểu Express app setup và middleware chain

---

## Phase 5: Frontend - Cấu Trúc & Setup

> **Mục tiêu**: Hiểu cấu hình Vite, Tailwind, cấu trúc React app

### 📁 Thứ tự đọc:

| # | File | Nội dung cần hiểu | Thời gian |
|---|------|-------------------|-----------|
| 1 | `frontend/vite.config.js` | Cấu hình Vite build tool | 5 phút |
| 2 | `frontend/tailwind.config.js` | Cấu hình Tailwind CSS | 5 phút |
| 3 | `frontend/postcss.config.js` | PostCSS plugins | 3 phút |
| 4 | `frontend/index.html` | HTML entry point | 2 phút |
| 5 | `frontend/src/main.jsx` | React entry point | 5 phút |
| 6 | `frontend/src/index.css` | Global styles, Tailwind imports | 5 phút |
| 7 | `frontend/src/App.jsx` | Root component, routing setup | 15 phút |

### 🔍 Điểm cần chú ý trong `App.jsx`:

```jsx
// 1. Provider pattern
<AuthProvider>
  <Router>
    <Routes>...</Routes>
  </Router>
</AuthProvider>

// 2. Protected Route component
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <Loading />;
  return isAuthenticated ? children : <Navigate to="/login" />;
}

// 3. Route definitions
<Route path="/login" element={<Login />} />
<Route path="/*" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
```

### ✅ Checklist Phase 5:
- [ ] Hiểu Vite là build tool thay thế CRA
- [ ] Hiểu Tailwind CSS utility-first approach
- [ ] Hiểu React app structure: main.jsx → App.jsx → Routes
- [ ] Hiểu ProtectedRoute pattern
- [ ] Hiểu AuthProvider wrap toàn app

---

## Phase 6: Frontend - State Management

> **Mục tiêu**: Hiểu cách quản lý state với Context API, custom hooks

### 📁 Thứ tự đọc:

| # | File | Nội dung cần hiểu | Thời gian |
|---|------|-------------------|-----------|
| 1 | `frontend/src/context/AuthContextDefinition.js` | Tạo context | 5 phút |
| 2 | `frontend/src/context/AuthContext.jsx` | AuthProvider với state và methods | 25 phút |
| 3 | `frontend/src/hooks/useAuth.js` | Custom hook để dùng auth context | 5 phút |
| 4 | `frontend/src/services/api.js` | Axios client cho schedule API | 15 phút |
| 5 | `frontend/src/utils/helpers.js` | Utility functions | 10 phút |

### 🔍 Luồng State Management:

```
┌─────────────────────────────────────────────────────────┐
│                    AuthProvider                          │
│  ┌─────────────────────────────────────────────────┐    │
│  │  State: user, loading, token                     │    │
│  │  Methods: login, register, logout, updateUser    │    │
│  └─────────────────────────────────────────────────┘    │
│                         │                                │
│                         ▼                                │
│  ┌─────────────────────────────────────────────────┐    │
│  │              AuthContext.Provider                │    │
│  │              value={{ user, login, ... }}        │    │
│  └─────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
            ┌─────────────────────────┐
            │    useAuth() hook       │
            │    const { user } =     │
            │      useAuth();         │
            └─────────────────────────┘
                          │
                          ▼
            ┌─────────────────────────┐
            │    Any Component        │
            │    Dashboard, Home...   │
            └─────────────────────────┘
```

### 🔍 Điểm cần chú ý trong `AuthContext.jsx`:

```jsx
// 1. State management
const [user, setUser] = useState(null);
const [token, setToken] = useState(localStorage.getItem('token'));

// 2. Axios default header
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

// 3. Login function
const login = async (email, password) => {
  const response = await axios.post('/api/auth/login', { email, password });
  localStorage.setItem('token', token);
  setUser(user);
};

// 4. Auto load user on mount
useEffect(() => {
  if (token) loadUser();
}, [token]);
```

### 🔍 Điểm cần chú ý trong `api.js`:

```javascript
// 1. Base URL configuration
axios.defaults.baseURL = 'http://localhost:5000';

// 2. API service object pattern
export const scheduleAPI = {
  getAll: async (params) => axios.get(API_URL, { params }),
  create: async (data) => axios.post(API_URL, data),
  // ...
};
```

### ✅ Checklist Phase 6:
- [ ] Hiểu Context API: createContext, Provider, useContext
- [ ] Hiểu custom hook pattern: useAuth()
- [ ] Hiểu cách lưu token vào localStorage
- [ ] Hiểu cách set Axios default header
- [ ] Hiểu API service pattern với async/await
- [ ] Hiểu utility functions: formatDateTime, isSameDay, getPriorityColor...

---

## Phase 7: Frontend - Pages

> **Mục tiêu**: Hiểu các trang chính và logic của từng trang

### 📁 Thứ tự đọc:

| # | File | Nội dung cần hiểu | Thời gian |
|---|------|-------------------|-----------|
| 1 | `frontend/src/pages/Auth/Login.jsx` | Form đăng nhập, validation | 15 phút |
| 2 | `frontend/src/pages/Auth/Register.jsx` | Form đăng ký | 10 phút |
| 3 | `frontend/src/pages/Dashboard.jsx` | Layout chính, sidebar, routing | 25 phút |
| 4 | `frontend/src/pages/Home.jsx` | Trang danh sách, CRUD logic | 30 phút |
| 5 | `frontend/src/pages/CalendarPage.jsx` | Xem lịch tháng | 15 phút |
| 6 | `frontend/src/pages/WeekViewPage.jsx` | Xem lịch tuần | 15 phút |
| 7 | `frontend/src/pages/DayViewPage.jsx` | Xem lịch ngày | 15 phút |
| 8 | `frontend/src/pages/StatsPage.jsx` | Thống kê với charts | 20 phút |
| 9 | `frontend/src/pages/Profile.jsx` | Quản lý hồ sơ | 15 phút |
| 10 | `frontend/src/pages/AdminPage.jsx` | Trang admin | 25 phút |

### 🔍 Điểm cần chú ý trong `Dashboard.jsx`:

```jsx
// 1. Nested routing
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/calendar" element={<CalendarPage />} />
  {user?.role === 'admin' && <Route path="/admin" element={<AdminPage />} />}
</Routes>

// 2. Sidebar navigation với active state
const isActive = location.pathname === item.path;
className={isActive ? 'bg-yellow-600' : 'hover:bg-gray-800'}

// 3. Conditional rendering cho admin menu
{user?.role === 'admin' && <AdminMenuItem />}
```

### 🔍 Điểm cần chú ý trong `Home.jsx`:

```jsx
// 1. Multiple state management
const [schedules, setSchedules] = useState([]);
const [filteredSchedules, setFilteredSchedules] = useState([]);
const [showForm, setShowForm] = useState(false);
const [editingSchedule, setEditingSchedule] = useState(null);
const [filters, setFilters] = useState({...});

// 2. useEffect dependencies
useEffect(() => { loadSchedules(); }, []);
useEffect(() => { applyFilters(); }, [schedules, filters, searchKeyword]);

// 3. CRUD handlers
const handleAddSchedule = async (data) => {
  await scheduleAPI.create(data);
  setShowForm(false);
  loadSchedules();
  toast.success('Thêm thành công!');
};
```

### 🔍 Điểm cần chú ý trong `StatsPage.jsx`:

```jsx
// 1. Recharts components
import { PieChart, Pie, BarChart, Bar, ResponsiveContainer } from 'recharts';

// 2. Data transformation cho charts
const statusData = [
  { name: 'Hoàn thành', value: stats?.byStatus?.completed, color: '#10b981' },
  // ...
];

// 3. Responsive charts
<ResponsiveContainer width="100%" height={300}>
  <PieChart>...</PieChart>
</ResponsiveContainer>
```

### ✅ Checklist Phase 7:
- [ ] Hiểu form handling với controlled components
- [ ] Hiểu nested routing trong Dashboard
- [ ] Hiểu state management trong Home (schedules, filters, form)
- [ ] Hiểu conditional rendering (admin menu, form modal)
- [ ] Hiểu data visualization với Recharts
- [ ] Hiểu toast notifications

---

## Phase 8: Frontend - Components

> **Mục tiêu**: Hiểu các components tái sử dụng

### 📁 Thứ tự đọc:

| # | File | Nội dung cần hiểu | Thời gian |
|---|------|-------------------|-----------|
| 1 | `frontend/src/components/ScheduleForm.jsx` | Form thêm/sửa lịch trình | 25 phút |
| 2 | `frontend/src/components/ScheduleList.jsx` | Hiển thị danh sách | 20 phút |
| 3 | `frontend/src/components/Calendar.jsx` | Calendar view component | 25 phút |
| 4 | `frontend/src/components/WeekView.jsx` | Week view component | 20 phút |
| 5 | `frontend/src/components/DayView.jsx` | Day view component | 15 phút |
| 6 | `frontend/src/components/SearchBar.jsx` | Thanh tìm kiếm | 10 phút |
| 7 | `frontend/src/components/FilterBar.jsx` | Bộ lọc | 10 phút |
| 8 | `frontend/src/components/StatsCards.jsx` | Cards thống kê | 10 phút |
| 9 | `frontend/src/components/ExportButton.jsx` | Xuất PDF/CSV | 25 phút |
| 10 | `frontend/src/components/AddScheduleButton.jsx` | Floating action button | 5 phút |

### 🔍 Điểm cần chú ý trong `ScheduleForm.jsx`:

```jsx
// 1. Props pattern
function ScheduleForm({ schedule, onSubmit, onCancel }) {
  // schedule: null (thêm mới) hoặc object (chỉnh sửa)
}

// 2. Controlled form với useState
const [formData, setFormData] = useState({
  title: schedule?.title || '',
  // ...
});

// 3. Generic change handler
const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }));
};

// 4. Form submission
const handleSubmit = (e) => {
  e.preventDefault();
  onSubmit(formData); // Gọi callback từ parent
};
```

### 🔍 Điểm cần chú ý trong `Calendar.jsx`:

```jsx
// 1. Props pattern
function Calendar({ schedules, selectedDate, onDateSelect }) {}

// 2. Calculate days in month
const getDaysInMonth = () => {
  // Logic tính các ngày trong tháng
  // Bao gồm cả ngày của tháng trước/sau để fill đủ tuần
};

// 3. Filter schedules for specific day
const getSchedulesForDay = (day) => {
  return schedules.filter(s => isSameDay(new Date(s.startTime), day));
};

// 4. Styling based on state
className={`
  ${isToday ? 'border-yellow-600' : 'border-gray-700'}
  ${isSelected ? 'ring-2 ring-yellow-600' : ''}
`}
```

### 🔍 Điểm cần chú ý trong `ExportButton.jsx`:

```jsx
// 1. jsPDF usage
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// 2. Remove Vietnamese accents (jsPDF không hỗ trợ)
const removeVietnameseAccents = (str) => {
  str = str.replace(/à|á|ạ|ả|ã.../g, 'a');
  // ...
};

// 3. Generate PDF
const doc = new jsPDF();
doc.text('Title', 14, 22);
autoTable(doc, { head: [[...]], body: [[...]] });
doc.save('filename.pdf');

// 4. Generate CSV
const csvContent = 'header1,header2\nvalue1,value2';
const blob = new Blob([csvContent], { type: 'text/csv' });
// Download blob
```

### ✅ Checklist Phase 8:
- [ ] Hiểu props drilling pattern
- [ ] Hiểu controlled form components
- [ ] Hiểu callback pattern (onSubmit, onChange, onSelect)
- [ ] Hiểu conditional styling với template literals
- [ ] Hiểu date calculations cho calendar
- [ ] Hiểu jsPDF và CSV export

---

## Phase 9: Tổng Hợp & Chạy Thử

> **Mục tiêu**: Kết nối tất cả, chạy thử và debug

### 📋 Checklist chạy project:

#### Backend:
```bash
cd backend
npm install
# Tạo file .env với MONGODB_URI và JWT_SECRET
npm run dev
```

#### Frontend:
```bash
cd frontend
npm install
npm run dev
```

### 🔍 Luồng hoàn chỉnh cần trace:

1. **Đăng nhập**:
   ```
   Login.jsx → AuthContext.login() → POST /api/auth/login 
   → authController.login() → User.findOne() → generateToken() 
   → Response → localStorage → Redirect Dashboard
   ```

2. **Xem danh sách lịch trình**:
   ```
   Home.jsx mount → loadSchedules() → scheduleAPI.getAll() 
   → GET /api/schedules (+ Bearer token) → protect middleware 
   → scheduleController.getAllSchedules() → Schedule.find({user}) 
   → Response → setSchedules() → Render ScheduleList
   ```

3. **Thêm lịch trình**:
   ```
   Click AddScheduleButton → setShowForm(true) → Render ScheduleForm 
   → Fill form → Submit → handleAddSchedule() → scheduleAPI.create() 
   → POST /api/schedules → scheduleController.createSchedule() 
   → Schedule.save() → Response → loadSchedules() → Update UI
   ```

### 🐛 Debug Tips:

| Vấn đề | Cách kiểm tra |
|--------|---------------|
| API không gọi được | Check CORS, check backend đang chạy |
| Token không gửi | Check localStorage, check axios header |
| Data không load | Check Network tab, check console.log |
| UI không update | Check useState, check useEffect dependencies |

### ✅ Final Checklist:
- [ ] Chạy được backend (port 5000)
- [ ] Chạy được frontend (port 5173)
- [ ] Đăng ký tài khoản mới được
- [ ] Đăng nhập được
- [ ] CRUD lịch trình hoạt động
- [ ] Các view (calendar, week, day) hiển thị đúng
- [ ] Thống kê hiển thị chart
- [ ] Export PDF/CSV hoạt động
- [ ] Admin panel hoạt động (nếu là admin)