# 📖 Hướng Dẫn Sử Dụng Personal Scheduler

Tài liệu hướng dẫn chi tiết các chức năng của ứng dụng quản lý lịch trình cá nhân.

---

## 📑 Mục Lục

1. [Đăng Ký & Đăng Nhập](#1-đăng-ký--đăng-nhập)
2. [Quản Lý Lịch Trình](#2-quản-lý-lịch-trình)
3. [Các Chế Độ Xem](#3-các-chế-độ-xem)
4. [Tìm Kiếm & Bộ Lọc](#4-tìm-kiếm--bộ-lọc)
5. [Thống Kê](#5-thống-kê)
6. [Xuất Dữ Liệu](#6-xuất-dữ-liệu)
7. [Quản Lý Hồ Sơ](#7-quản-lý-hồ-sơ)
8. [Trang Admin](#8-trang-admin-chỉ-dành-cho-admin)

---

## 1. Đăng Ký & Đăng Nhập

### 🔐 Đăng Ký Tài Khoản Mới

1. Truy cập trang web và nhấn **"Đăng ký"**
2. Điền các thông tin:
   - **Họ tên**: Tên hiển thị của bạn
   - **Email**: Địa chỉ email (dùng để đăng nhập)
   - **Mật khẩu**: Tối thiểu 6 ký tự
3. Nhấn nút **"Đăng ký"**
4. Hệ thống sẽ tự động đăng nhập sau khi đăng ký thành công

### 🔑 Đăng Nhập

1. Nhập **Email** và **Mật khẩu** đã đăng ký
2. Nhấn nút **"Đăng nhập"**
3. Sau khi đăng nhập thành công, bạn sẽ được chuyển đến trang Dashboard

### 🚪 Đăng Xuất

- Nhấn vào nút **"Đăng xuất"** ở cuối sidebar bên trái

---

## 2. Quản Lý Lịch Trình

### ➕ Thêm Lịch Trình Mới

1. Nhấn nút **"+ Thêm"** (nút tròn màu vàng góc phải màn hình)
2. Điền thông tin lịch trình:

| Trường | Mô tả | Bắt buộc |
|--------|-------|----------|
| **Tiêu đề** | Tên công việc | ✅ Có |
| **Mô tả** | Chi tiết công việc | ❌ Không |
| **Thời gian bắt đầu** | Ngày giờ bắt đầu | ✅ Có |
| **Thời gian kết thúc** | Ngày giờ kết thúc | ✅ Có |
| **Mức độ ưu tiên** | Cao / Trung bình / Thấp | ❌ Không |
| **Trạng thái** | Chưa hoàn thành / Đang thực hiện / Đã hoàn thành | ❌ Không |
| **Danh mục** | Công việc, Cá nhân, Học tập, Sức khỏe... | ❌ Không |
| **Tags** | Nhãn tùy chỉnh (phân cách bằng dấu phẩy) | ❌ Không |

3. **Công việc lặp lại** (tùy chọn):
   - Tick vào ô "🔄 Công việc lặp lại"
   - Chọn tần suất: **Hàng ngày / Hàng tuần / Hàng tháng**
   - Chọn ngày kết thúc lặp lại

4. Nhấn **"Lưu"** để tạo lịch trình

### ✏️ Chỉnh Sửa Lịch Trình

1. Tìm lịch trình cần sửa trong danh sách
2. Nhấn vào **icon bút chì (✏️)** hoặc nút **"Sửa"**
3. Chỉnh sửa thông tin cần thay đổi
4. Nhấn **"Lưu"** để cập nhật

### 🗑️ Xóa Lịch Trình

1. Tìm lịch trình cần xóa
2. Nhấn vào **icon thùng rác (🗑️)** hoặc nút **"Xóa"**
3. Xác nhận xóa trong hộp thoại

### ✅ Cập Nhật Trạng Thái Nhanh

- Nhấn vào **badge trạng thái** để thay đổi nhanh:
  - 🔴 **Chưa hoàn thành** → 🔵 **Đang thực hiện** → 🟢 **Đã hoàn thành**

---

## 3. Các Chế Độ Xem

### 📋 Danh Sách (Mặc định)

- Hiển thị tất cả lịch trình dạng danh sách
- Sắp xếp theo thời gian bắt đầu
- Dễ dàng quản lý, tìm kiếm và lọc

**Cách truy cập**: Nhấn **"Danh sách"** trên sidebar

### 📅 Lịch Tháng

- Hiển thị lịch trình theo dạng calendar tháng
- Mỗi ô ngày hiển thị các công việc trong ngày đó
- Nhấn vào ngày để xem chi tiết

**Chức năng**:
- Nút **"Hôm nay"**: Quay về ngày hiện tại
- Nút **◀ ▶**: Di chuyển giữa các tháng
- Nhấn vào ngày: Xem lịch trình của ngày đó

**Cách truy cập**: Nhấn **"Lịch tháng"** trên sidebar

### 📆 Lịch Tuần

- Hiển thị lịch trình 7 ngày trong tuần
- Dạng timeline theo giờ
- Dễ thấy các công việc xung đột thời gian

**Chức năng**:
- Nút **"Tuần này"**: Quay về tuần hiện tại
- Nút **◀ ▶**: Di chuyển giữa các tuần

**Cách truy cập**: Nhấn **"Tuần"** trên sidebar

### ⏰ Lịch Ngày

- Xem chi tiết lịch trình trong một ngày cụ thể
- Hiển thị timeline theo giờ
- Phù hợp để lập kế hoạch chi tiết

**Chức năng**:
- Nút **"Hôm nay"**: Quay về ngày hiện tại
- Nút **◀ ▶**: Di chuyển giữa các ngày
- Chọn ngày từ date picker

**Cách truy cập**: Nhấn **"Ngày"** trên sidebar

---

## 4. Tìm Kiếm & Bộ Lọc

### 🔍 Tìm Kiếm

1. Nhập từ khóa vào ô tìm kiếm
2. Hệ thống tìm kiếm theo:
   - Tiêu đề lịch trình
   - Mô tả lịch trình
3. Kết quả hiển thị ngay lập tức

### 🎛️ Bộ Lọc

**Lọc theo thời gian**:
- **Tất cả**: Hiển thị tất cả lịch trình
- **Hôm nay**: Chỉ lịch trình trong ngày
- **Tuần này**: Lịch trình trong tuần hiện tại
- **Tháng này**: Lịch trình trong tháng hiện tại

**Lọc theo trạng thái**:
- Chưa hoàn thành
- Đang thực hiện
- Đã hoàn thành

**Lọc theo mức độ ưu tiên**:
- Cao (🔴)
- Trung bình (🟡)
- Thấp (🟢)

---

## 5. Thống Kê

Trang thống kê cung cấp cái nhìn tổng quan về công việc của bạn.

### 📊 Các Số Liệu

| Thống kê | Mô tả |
|----------|-------|
| **Tổng công việc** | Tổng số lịch trình đã tạo |
| **Đã hoàn thành** | Số công việc có trạng thái "Đã hoàn thành" |
| **Đang thực hiện** | Số công việc đang làm |
| **Quá hạn** | Công việc chưa hoàn thành nhưng đã qua deadline |

### 📈 Biểu Đồ

1. **Biểu đồ tròn trạng thái**: Tỷ lệ công việc theo trạng thái
2. **Biểu đồ cột ưu tiên**: Số lượng công việc theo mức độ ưu tiên
3. **Top danh mục**: Các danh mục có nhiều công việc nhất

**Cách truy cập**: Nhấn **"Thống kê"** trên sidebar

---

## 6. Xuất Dữ Liệu

### 📥 Xuất PDF

1. Nhấn nút **"Xuất dữ liệu"** (góc phải màn hình)
2. Chọn **khoảng thời gian** (tùy chọn):
   - Từ ngày
   - Đến ngày
3. Chọn định dạng **PDF**
4. Nhấn **"Xuất"**
5. File PDF sẽ tự động tải về

**Nội dung file PDF**:
- Bảng danh sách lịch trình
- Tiêu đề, danh mục, thời gian, ưu tiên, trạng thái

### 📥 Xuất CSV

1. Nhấn nút **"Xuất dữ liệu"**
2. Chọn **khoảng thời gian** (tùy chọn)
3. Chọn định dạng **CSV**
4. Nhấn **"Xuất"**
5. File CSV tải về, có thể mở bằng Excel

---

## 7. Quản Lý Hồ Sơ

### 👤 Xem & Cập Nhật Thông Tin

1. Nhấn **"Hồ sơ"** trên sidebar
2. Thông tin có thể chỉnh sửa:
   - **Họ tên**
   - **Múi giờ**
3. Nhấn **"Lưu"** để cập nhật

### 🖼️ Thay Đổi Avatar

1. Vào trang **"Hồ sơ"**
2. Nhấn vào ảnh avatar hiện tại hoặc nút **"Thay đổi ảnh"**
3. Chọn file ảnh từ máy tính
4. Ảnh sẽ được upload và cập nhật tự động

**Định dạng hỗ trợ**: JPG, PNG, GIF  
**Kích thước tối đa**: 5MB

### 🔒 Đổi Mật Khẩu

1. Vào trang **"Hồ sơ"**
2. Nhập **mật khẩu hiện tại**
3. Nhập **mật khẩu mới** (tối thiểu 6 ký tự)
4. Xác nhận **mật khẩu mới**
5. Nhấn **"Đổi mật khẩu"**

---

## 8. Trang Admin (Chỉ dành cho Admin)

> ⚠️ **Lưu ý**: Chức năng này chỉ hiển thị cho tài khoản có quyền Admin

### 📊 Thống Kê Hệ Thống

- **Tổng Users**: Số lượng người dùng đã đăng ký
- **Active Users**: Người dùng đang hoạt động
- **Admins**: Số lượng tài khoản admin
- **Schedules**: Tổng số lịch trình trong hệ thống

### 👥 Quản Lý Users

**Xem danh sách users**:
- Tìm kiếm theo tên hoặc email
- Lọc theo role (User/Admin)
- Phân trang

**Các thao tác với user**:

| Thao tác | Mô tả |
|----------|-------|
| **Thay đổi Role** | Chuyển đổi giữa User ↔ Admin |
| **Khóa/Mở khóa** | Vô hiệu hóa hoặc kích hoạt tài khoản |
| **Xóa User** | Xóa tài khoản và tất cả dữ liệu liên quan |

**Cách truy cập**: Nhấn **"Admin"** trên sidebar (chỉ hiển thị với admin)

---

## 💡 Mẹo Sử Dụng

### Tối Ưu Hóa Công Việc

1. **Đặt mức ưu tiên hợp lý**: Sử dụng "Cao" cho công việc quan trọng, deadline gấp
2. **Phân loại theo danh mục**: Giúp dễ dàng lọc và quản lý
3. **Sử dụng tags**: Thêm nhãn để nhóm các công việc liên quan
4. **Cập nhật trạng thái thường xuyên**: Giữ danh sách luôn chính xác

### Theo Dõi Tiến Độ

1. Kiểm tra trang **Thống kê** hàng tuần
2. Chú ý các công việc **Quá hạn**
3. Xuất báo cáo **PDF/CSV** cuối tuần/tháng

### Phím Tắt & Thao Tác Nhanh

- **Click vào ngày trên Calendar**: Xem lịch trình ngày đó
- **Click vào trạng thái**: Thay đổi nhanh trạng thái
- **Kéo thả** (nếu có): Di chuyển lịch trình giữa các ngày

---

## 📞 Hỗ Trợ

Nếu gặp vấn đề khi sử dụng, vui lòng:
1. Kiểm tra lại hướng dẫn này
2. Refresh trang web (F5)
3. Đăng xuất và đăng nhập lại
4. Liên hệ admin hệ thống

---

*Tài liệu cập nhật lần cuối: Tháng 12/2025*
