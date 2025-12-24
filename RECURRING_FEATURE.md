# 🔄 Tính Năng Lịch Lặp Lại - Recurring Schedules

## 📋 Tổng Quan

Tính năng lịch lặp lại đã được triển khai đầy đủ với khả năng tự động tạo nhiều lịch trình cho các ngày lặp lại.

---

## ✨ Cách Hoạt Động

### **1. Tạo Lịch Lặp Lại**

Khi bạn tạo một lịch trình và tick vào "🔄 Công việc lặp lại":

1. **Chọn tần suất lặp lại:**
   - Hàng ngày (daily)
   - Hàng tuần (weekly)  
   - Hàng tháng (monthly)

2. **Chọn ngày kết thúc lặp lại** (tùy chọn):
   - Ví dụ: 31/12/2025
   - Để trống nếu muốn lặp 1 năm (mặc định)

3. **Kết quả:**
   - Hệ thống tự động tạo **schedule parent** (lịch gốc)
   - Tạo thêm **nhiều schedule instances** cho mỗi lần lặp lại
   - Tất cả các lịch sẽ xuất hiện trong danh sách

**Ví dụ:**
```
Tạo lịch "Họp Daily" vào 23/12/2025, lặp hàng ngày đến 31/12/2025
→ Tạo 9 lịch trình:
  - 23/12/2025 (parent)
  - 24/12/2025 (instance)
  - 25/12/2025 (instance)
  - ...
  - 31/12/2025 (instance)
```

---

## 🔍 Nhận Diện Lịch Lặp Lại

### **Badge Hiển Thị:**

Mỗi lịch trình có badge màu xanh dương với icon 🔄:

- **Parent schedule**: `🔄 Lặp lại (Hàng ngày)` - hiển thị loại lặp
- **Instance schedule**: `🔄 Lặp lại` - đơn giản hơn

---

## ✏️ Chỉnh Sửa Lịch Lặp Lại

### **Khi sửa Parent Schedule:**

Hệ thống sẽ hỏi bạn:

```
Lịch trình này là lịch lặp lại.

Nhấn OK để cập nhật TOÀN BỘ chuỗi lịch lặp lại
Nhấn Cancel để chỉ cập nhật lịch này
```

**Chọn OK (Update All):**
- Cập nhật tất cả instances trong tương lai
- Các trường được cập nhật: `title`, `description`, `priority`, `category`, `tags`
- Thời gian của các instance KHÔNG thay đổi (giữ nguyên pattern)

**Chọn Cancel (Update Single):**
- Chỉ cập nhật lịch hiện tại
- Các instance khác không đổi

### **Khi sửa Instance Schedule:**

- Chỉ cập nhật instance đó
- Không ảnh hưởng parent hoặc các instance khác

---

## 🗑️ Xóa Lịch Lặp Lại

### **Khi xóa Parent Schedule:**

Hệ thống hỏi 2 lần:

**Bước 1:**
```
Lịch trình này là lịch lặp lại.

Nhấn OK để xóa TOÀN BỘ chuỗi lịch lặp lại
Nhấn Cancel để chỉ xóa lịch này
```

**Bước 2:** Xác nhận lại
```
Xác nhận xóa TOÀN BỘ chuỗi lịch lặp lại?
```

### **Khi xóa Instance Schedule:**

```
Xóa lịch trình này trong chuỗi lặp lại?
```

- Chỉ xóa instance đó
- Parent và các instance khác vẫn giữ nguyên

---

## 🛠️ Kỹ Thuật Triển Khai

### **Backend (Node.js)**

**File mới:** `backend/utils/recurringUtils.js`
- `generateRecurringInstances()` - Tạo các instances từ parent
- `deleteRecurringInstances()` - Xóa tất cả instances của parent
- `updateRecurringInstances()` - Cập nhật tất cả instances trong tương lai

**Cập nhật:** `backend/controllers/scheduleController.js`
- `createSchedule()`: Tự động tạo instances khi `isRecurring = true`
- `updateSchedule()`: Hỗ trợ query param `?updateType=single|all`
- `deleteSchedule()`: Hỗ trợ query param `?deleteType=single|all`

**Database Schema:**
```javascript
{
  isRecurring: Boolean,
  recurringType: String (daily, weekly, monthly),
  recurringEndDate: Date,
  parentScheduleId: ObjectId (ref to parent schedule)
}
```

### **Frontend (React)**

**Cập nhật:**
- `services/api.js`: Thêm params `updateType` và `deleteType`
- `pages/Home.jsx`: Logic hỏi user khi update/delete recurring
- `components/ScheduleList.jsx`: Hiển thị recurring badge

---

## 📊 Giới Hạn

- Tối đa **100 instances** cho mỗi recurring schedule
- Nếu không set `recurringEndDate`, mặc định lặp **1 năm**
- Chỉ cập nhật instances **trong tương lai** khi update all

---

## 🎯 Use Cases

### **1. Họp Daily Standup**
```
Tiêu đề: Daily Standup
Thời gian: 9:00 - 9:15 mỗi ngày
Lặp lại: Hàng ngày
Kết thúc: 31/12/2025
→ Tự động tạo lịch cho tất cả các ngày làm việc
```

### **2. Review Tuần**
```
Tiêu đề: Weekly Review
Thời gian: Thứ 6, 14:00 - 15:00
Lặp lại: Hàng tuần
Kết thúc: 3 tháng sau
→ Tạo 12 lịch review (1 lịch/tuần)
```

### **3. Họp Tháng**
```
Tiêu đề: Monthly Planning
Thời gian: Ngày 1 hàng tháng, 10:00 - 11:00
Lặp lại: Hàng tháng
Kết thúc: 31/12/2025
→ Tạo lịch cho ngày 1 của mỗi tháng
```

---

## 🐛 Xử Lý Edge Cases

1. **Tháng có ít ngày hơn:**
   - Nếu chọn ngày 31 và tháng chỉ có 30 ngày
   - Tự động chuyển về ngày cuối tháng đó

2. **Recurring vô thời hạn:**
   - Nếu không set end date
   - Tạo instances cho 1 năm tới

3. **Quá nhiều instances:**
   - Giới hạn tối đa 100 instances
   - Thông báo nếu vượt quá

---

## ✅ Testing

### **Test Case 1: Tạo Daily Recurring**
1. Tạo lịch "Test Daily" ngày 23/12/2025
2. Tick "Công việc lặp lại" → Chọn "Hàng ngày"
3. Set end date: 27/12/2025
4. **Expected:** Thấy 5 lịch (23, 24, 25, 26, 27/12)

### **Test Case 2: Update All**
1. Sửa parent schedule "Test Daily"
2. Chọn OK (update all)
3. Đổi priority thành "Cao"
4. **Expected:** Tất cả 5 lịch đều có priority "Cao"

### **Test Case 3: Delete Single**
1. Xóa instance ngày 25/12
2. Chọn xóa single
3. **Expected:** Còn lại 4 lịch (23, 24, 26, 27/12)

### **Test Case 4: Delete All**
1. Xóa parent schedule (23/12)
2. Chọn OK (delete all)
3. **Expected:** Tất cả instances bị xóa

---

## 📝 Notes

- Recurring badge màu xanh dương để dễ nhận diện
- Parent schedule có icon và text đầy đủ hơn
- Instances chỉ hiển thị icon đơn giản
- Khi search/filter, tất cả instances đều được tìm kiếm

---

**Updated:** December 23, 2025
**Version:** 1.0.0
