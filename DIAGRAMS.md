# 📊 Sơ Đồ UML - Personal Scheduler

Tài liệu chứa các sơ đồ PlantUML mô tả kiến trúc và luồng hoạt động của hệ thống.

---

## 📑 Mục Lục

1. [Sơ Đồ Actor](#1-sơ-đồ-actor)
2. [Sơ Đồ Use Case](#2-sơ-đồ-use-case)
3. [Sơ Đồ Activity](#3-sơ-đồ-activity)
4. [Sơ Đồ Luồng Dữ Liệu](#4-sơ-đồ-luồng-dữ-liệu)
5. [Sơ Đồ Sequence](#5-sơ-đồ-sequence)
6. [Sơ Đồ Class](#6-sơ-đồ-class)
7. [Sơ Đồ Component](#7-sơ-đồ-component)

---

## 1. Sơ Đồ Actor

```plantuml
@startuml Actor_Diagram
!theme plain

title Sơ Đồ Actor - Personal Scheduler

' Định nghĩa actors
actor "Khách (Guest)" as Guest #LightGray
actor "Người dùng (User)" as User #LightBlue
actor "Quản trị viên (Admin)" as Admin #Gold

' Mối quan hệ kế thừa
Guest <|-- User : Đăng ký/Đăng nhập
User <|-- Admin : Được cấp quyền

' Mô tả
note right of Guest
  **Khách (Guest)**
  - Xem trang đăng nhập
  - Xem trang đăng ký
  - Tạo tài khoản mới
end note

note right of User
  **Người dùng (User)**
  - Quản lý lịch trình cá nhân
  - Xem thống kê cá nhân
  - Quản lý hồ sơ
  - Xuất dữ liệu
end note

note right of Admin
  **Quản trị viên (Admin)**
  - Tất cả quyền của User
  - Quản lý người dùng
  - Xem thống kê hệ thống
  - Khóa/Mở khóa tài khoản
end note

@enduml
```

---

## 2. Sơ Đồ Use Case

### 2.1. Use Case Tổng Quan

```plantuml
@startuml UseCase_Overview
!theme plain

title Use Case Diagram - Personal Scheduler (Tổng quan)

left to right direction
skinparam packageStyle rectangle

actor "Guest" as G #LightGray
actor "User" as U #LightBlue
actor "Admin" as A #Gold

rectangle "Personal Scheduler System" {
  ' Authentication
  package "Xác thực" {
    usecase "Đăng ký" as UC1
    usecase "Đăng nhập" as UC2
    usecase "Đăng xuất" as UC3
  }
  
  ' Schedule Management
  package "Quản lý Lịch trình" {
    usecase "Xem danh sách lịch trình" as UC4
    usecase "Thêm lịch trình" as UC5
    usecase "Sửa lịch trình" as UC6
    usecase "Xóa lịch trình" as UC7
    usecase "Tìm kiếm lịch trình" as UC8
    usecase "Lọc lịch trình" as UC9
  }
  
  ' Views
  package "Chế độ xem" {
    usecase "Xem lịch tháng" as UC10
    usecase "Xem lịch tuần" as UC11
    usecase "Xem lịch ngày" as UC12
  }
  
  ' Statistics & Export
  package "Thống kê & Xuất" {
    usecase "Xem thống kê" as UC13
    usecase "Xuất PDF" as UC14
    usecase "Xuất CSV" as UC15
  }
  
  ' Profile
  package "Hồ sơ" {
    usecase "Cập nhật thông tin" as UC16
    usecase "Thay đổi avatar" as UC17
    usecase "Đổi mật khẩu" as UC18
  }
  
  ' Admin
  package "Quản trị (Admin)" {
    usecase "Xem danh sách users" as UC19
    usecase "Thay đổi role user" as UC20
    usecase "Khóa/Mở khóa user" as UC21
    usecase "Xóa user" as UC22
    usecase "Xem thống kê hệ thống" as UC23
  }
}

' Guest connections
G --> UC1
G --> UC2

' User connections
U --> UC2
U --> UC3
U --> UC4
U --> UC5
U --> UC6
U --> UC7
U --> UC8
U --> UC9
U --> UC10
U --> UC11
U --> UC12
U --> UC13
U --> UC14
U --> UC15
U --> UC16
U --> UC17
U --> UC18

' Admin connections (kế thừa từ User + thêm)
A --> UC19
A --> UC20
A --> UC21
A --> UC22
A --> UC23

' Relationships
UC5 ..> UC4 : <<include>>
UC6 ..> UC4 : <<include>>
UC7 ..> UC4 : <<include>>

@enduml
```

### 2.2. Use Case Chi Tiết - Quản Lý Lịch Trình

```plantuml
@startuml UseCase_Schedule_Detail
!theme plain

title Use Case - Quản lý Lịch trình (Chi tiết)

left to right direction

actor "User" as U #LightBlue

rectangle "Quản lý Lịch trình" {
  usecase "Xem danh sách\nlịch trình" as UC1
  usecase "Thêm lịch trình\nmới" as UC2
  usecase "Sửa lịch trình" as UC3
  usecase "Xóa lịch trình" as UC4
  usecase "Tìm kiếm" as UC5
  usecase "Lọc theo\ntrạng thái" as UC6
  usecase "Lọc theo\nưu tiên" as UC7
  usecase "Lọc theo\nthời gian" as UC8
  usecase "Cập nhật\ntrạng thái nhanh" as UC9
  usecase "Tạo lịch\nlặp lại" as UC10
  usecase "Thêm tags" as UC11
  usecase "Chọn danh mục" as UC12
}

U --> UC1
U --> UC2
U --> UC3
U --> UC4
U --> UC5

UC1 <.. UC6 : <<extend>>
UC1 <.. UC7 : <<extend>>
UC1 <.. UC8 : <<extend>>

UC2 ..> UC10 : <<extend>>
UC2 ..> UC11 : <<extend>>
UC2 ..> UC12 : <<include>>

UC3 ..> UC9 : <<extend>>

@enduml
```

### 2.3. Use Case Chi Tiết - Admin

```plantuml
@startuml UseCase_Admin_Detail
!theme plain

title Use Case - Quản trị hệ thống (Admin)

left to right direction

actor "Admin" as A #Gold

rectangle "Admin Panel" {
  usecase "Xem thống kê\nhệ thống" as UC1
  usecase "Xem danh sách\nngười dùng" as UC2
  usecase "Tìm kiếm\nngười dùng" as UC3
  usecase "Lọc theo role" as UC4
  usecase "Xem chi tiết\nngười dùng" as UC5
  usecase "Thay đổi role\n(User ↔ Admin)" as UC6
  usecase "Khóa tài khoản" as UC7
  usecase "Mở khóa\ntài khoản" as UC8
  usecase "Xóa người dùng" as UC9
  usecase "Xóa lịch trình\nliên quan" as UC10
}

A --> UC1
A --> UC2
A --> UC5
A --> UC6
A --> UC7
A --> UC8
A --> UC9

UC2 <.. UC3 : <<extend>>
UC2 <.. UC4 : <<extend>>

UC9 ..> UC10 : <<include>>

note right of UC6
  Không thể thay đổi
  role của chính mình
end note

note right of UC7
  Không thể khóa
  tài khoản của chính mình
end note

@enduml
```

---

## 3. Sơ Đồ Activity

### 3.1. Activity - Đăng Nhập

```plantuml
@startuml Activity_Login
!theme plain

title Activity Diagram - Đăng nhập

start

:Người dùng truy cập trang đăng nhập;

:Nhập Email và Mật khẩu;

:Nhấn nút "Đăng nhập";

:Gửi request đến server;

if (Email tồn tại?) then (Có)
  if (Mật khẩu đúng?) then (Có)
    if (Tài khoản active?) then (Có)
      :Tạo JWT Token;
      :Lưu token vào localStorage;
      :Chuyển hướng đến Dashboard;
      #LightGreen:Đăng nhập thành công;
    else (Không - Bị khóa)
      #LightCoral:Hiển thị lỗi "Tài khoản đã bị khóa";
    endif
  else (Sai)
    #LightCoral:Hiển thị lỗi "Email hoặc mật khẩu không đúng";
  endif
else (Không)
  #LightCoral:Hiển thị lỗi "Email hoặc mật khẩu không đúng";
endif

stop

@enduml
```

### 3.2. Activity - Đăng Ký

```plantuml
@startuml Activity_Register
!theme plain

title Activity Diagram - Đăng ký tài khoản

start

:Người dùng truy cập trang đăng ký;

:Nhập Họ tên, Email, Mật khẩu;

:Nhấn nút "Đăng ký";

:Validate dữ liệu đầu vào;

if (Dữ liệu hợp lệ?) then (Có)
  :Gửi request đến server;
  
  if (Email đã tồn tại?) then (Có)
    #LightCoral:Hiển thị lỗi "Email đã được sử dụng";
  else (Không)
    :Hash mật khẩu với bcrypt;
    :Tạo user mới trong database;
    :Tạo JWT Token;
    :Lưu token vào localStorage;
    :Chuyển hướng đến Dashboard;
    #LightGreen:Đăng ký thành công;
  endif
else (Không)
  #LightCoral:Hiển thị lỗi validation;
  note right
    - Tên không được trống
    - Email không hợp lệ
    - Mật khẩu < 6 ký tự
  end note
endif

stop

@enduml
```

### 3.3. Activity - Thêm Lịch Trình

```plantuml
@startuml Activity_AddSchedule
!theme plain

title Activity Diagram - Thêm lịch trình mới

start

:Nhấn nút "+ Thêm";

:Hiển thị form thêm lịch trình;

:Nhập thông tin lịch trình|
- Tiêu đề (bắt buộc)
- Mô tả
- Thời gian bắt đầu (bắt buộc)
- Thời gian kết thúc (bắt buộc)
- Mức độ ưu tiên
- Trạng thái
- Danh mục
- Tags;

if (Công việc lặp lại?) then (Có)
  :Chọn tần suất lặp lại|
  - Hàng ngày
  - Hàng tuần
  - Hàng tháng;
  
  :Chọn ngày kết thúc lặp lại;
endif

:Nhấn nút "Lưu";

:Validate dữ liệu;

if (Dữ liệu hợp lệ?) then (Có)
  :Gửi request POST đến API;
  
  if (Request thành công?) then (Có)
    :Lưu vào database;
    :Đóng form;
    :Refresh danh sách lịch trình;
    #LightGreen:Hiển thị thông báo "Thêm thành công";
  else (Không)
    #LightCoral:Hiển thị lỗi từ server;
  endif
else (Không)
  #LightCoral:Hiển thị lỗi validation|
  - Tiêu đề trống
  - Thiếu thời gian
  - Thời gian không hợp lệ;
endif

stop

@enduml
```

### 3.4. Activity - Xem Và Lọc Lịch Trình

```plantuml
@startuml Activity_ViewFilter
!theme plain

title Activity Diagram - Xem và Lọc lịch trình

start

:Truy cập trang Danh sách;

:Gửi request GET /api/schedules;

:Nhận danh sách lịch trình từ server;

:Hiển thị danh sách;

fork
  :Nhập từ khóa tìm kiếm;
  :Lọc theo tiêu đề/mô tả;
fork again
  :Chọn bộ lọc trạng thái;
  :Lọc theo trạng thái;
fork again
  :Chọn bộ lọc ưu tiên;
  :Lọc theo mức độ ưu tiên;
fork again
  :Chọn bộ lọc thời gian;
  if (Lọc nào?) then (Hôm nay)
    :Lọc lịch trình hôm nay;
  elseif (Tuần này) then
    :Lọc lịch trình tuần này;
  elseif (Tháng này) then
    :Lọc lịch trình tháng này;
  else (Tất cả)
    :Hiển thị tất cả;
  endif
end fork

:Cập nhật danh sách hiển thị;

stop

@enduml
```

### 3.5. Activity - Xuất Dữ Liệu

```plantuml
@startuml Activity_Export
!theme plain

title Activity Diagram - Xuất dữ liệu

start

:Nhấn nút "Xuất dữ liệu";

:Hiển thị modal xuất;

:Chọn khoảng thời gian (tùy chọn)|
- Từ ngày
- Đến ngày;

if (Định dạng xuất?) then (PDF)
  :Lấy dữ liệu lịch trình;
  
  if (Có dữ liệu?) then (Có)
    :Loại bỏ dấu tiếng Việt;
    :Tạo document PDF với jsPDF;
    :Thêm tiêu đề;
    :Tạo bảng dữ liệu với autoTable;
    :Tải file PDF;
    #LightGreen:Xuất PDF thành công;
  else (Không)
    #LightCoral:Thông báo "Không có dữ liệu";
  endif
  
else (CSV)
  :Lấy dữ liệu lịch trình;
  
  if (Có dữ liệu?) then (Có)
    :Tạo header CSV;
    :Chuyển đổi dữ liệu sang format CSV;
    :Tạo Blob và download link;
    :Tải file CSV;
    #LightGreen:Xuất CSV thành công;
  else (Không)
    #LightCoral:Thông báo "Không có dữ liệu";
  endif
endif

:Đóng modal;

stop

@enduml
```

### 3.6. Activity - Admin Quản Lý User

```plantuml
@startuml Activity_AdminManageUser
!theme plain

title Activity Diagram - Admin quản lý người dùng

start

:Admin truy cập trang Admin;

:Kiểm tra quyền admin;

if (Có quyền admin?) then (Có)
  :Hiển thị Admin Dashboard;
  :Load thống kê hệ thống;
  :Load danh sách users;
  
  fork
    :Tìm kiếm user;
  fork again
    :Lọc theo role;
  end fork
  
  :Hiển thị danh sách users;
  
  switch (Thao tác?)
    case (Thay đổi Role)
      if (Là chính mình?) then (Có)
        #LightCoral:Lỗi: Không thể đổi role của chính mình;
      else (Không)
        :Gửi request PUT /role;
        :Cập nhật role user;
        #LightGreen:Thành công;
      endif
      
    case (Khóa/Mở khóa)
      if (Là chính mình?) then (Có)
        #LightCoral:Lỗi: Không thể khóa chính mình;
      else (Không)
        :Gửi request PUT /toggle-status;
        :Cập nhật trạng thái;
        #LightGreen:Thành công;
      endif
      
    case (Xóa User)
      if (Là chính mình?) then (Có)
        #LightCoral:Lỗi: Không thể xóa chính mình;
      else (Không)
        :Hiển thị xác nhận;
        if (Xác nhận xóa?) then (Có)
          :Xóa tất cả schedules của user;
          :Xóa user;
          #LightGreen:Xóa thành công;
        else (Không)
          :Hủy thao tác;
        endif
      endif
  endswitch
  
else (Không)
  #LightCoral:Chuyển hướng về Dashboard;
  :Hiển thị lỗi "Không có quyền truy cập";
endif

stop

@enduml
```

---

## 4. Sơ Đồ Luồng Dữ Liệu

### 4.1. Data Flow Diagram - Level 0 (Context)

```plantuml
@startuml DFD_Level0
!theme plain

title Data Flow Diagram - Level 0 (Context Diagram)

' External entities
rectangle "Người dùng\n(User)" as User #LightBlue
rectangle "Quản trị viên\n(Admin)" as Admin #Gold

' Main process
usecase "Personal\nScheduler\nSystem" as System #LightGreen

' Data stores
database "MongoDB\nDatabase" as DB #LightGray

' Data flows - User
User --> System : Thông tin đăng ký/đăng nhập
User --> System : Dữ liệu lịch trình
User --> System : Yêu cầu xem/lọc/tìm kiếm
System --> User : Token xác thực
System --> User : Danh sách lịch trình
System --> User : Thống kê cá nhân
System --> User : File xuất (PDF/CSV)

' Data flows - Admin
Admin --> System : Yêu cầu quản lý users
System --> Admin : Thống kê hệ thống
System --> Admin : Danh sách users

' Data flows - Database
System --> DB : Lưu/Cập nhật dữ liệu
DB --> System : Truy vấn dữ liệu

@enduml
```

### 4.2. Data Flow Diagram - Level 1

```plantuml
@startuml DFD_Level1
!theme plain

title Data Flow Diagram - Level 1

left to right direction

' External entities
rectangle "User" as User #LightBlue
rectangle "Admin" as Admin #Gold

' Processes
usecase "1.0\nXác thực" as P1 #LightYellow
usecase "2.0\nQuản lý\nLịch trình" as P2 #LightYellow
usecase "3.0\nThống kê &\nBáo cáo" as P3 #LightYellow
usecase "4.0\nQuản lý\nHồ sơ" as P4 #LightYellow
usecase "5.0\nQuản trị\nHệ thống" as P5 #LightYellow

' Data stores
database "D1: Users" as D1 #LightGray
database "D2: Schedules" as D2 #LightGray

' User flows
User --> P1 : Email, Password
P1 --> User : JWT Token

User --> P2 : CRUD Requests
P2 --> User : Schedule Data

User --> P3 : View Stats Request
P3 --> User : Statistics, Reports

User --> P4 : Profile Updates
P4 --> User : Updated Profile

' Admin flows
Admin --> P5 : User Management Requests
P5 --> Admin : User List, System Stats

' Process to Data Store flows
P1 <--> D1 : User Data
P2 <--> D2 : Schedule Data
P3 <-- D2 : Schedule Data for Stats
P4 <--> D1 : Profile Data
P5 <--> D1 : User Management
P5 <-- D2 : Schedule Count

@enduml
```

### 4.3. Data Flow - Authentication Flow

```plantuml
@startuml DFD_Auth
!theme plain

title Data Flow - Authentication

left to right direction

actor "Client\n(Browser)" as Client #LightBlue
rectangle "Frontend\n(React)" as FE #LightGreen
rectangle "Backend\n(Express)" as BE #Orange
database "MongoDB" as DB #LightGray

Client --> FE : 1. Nhập credentials
FE --> BE : 2. POST /api/auth/login\n{email, password}
BE --> DB : 3. Query User by email
DB --> BE : 4. Return User document
BE --> BE : 5. Compare password\n(bcrypt)
BE --> BE : 6. Generate JWT Token
BE --> FE : 7. Return {token, user}
FE --> FE : 8. Save token to\nlocalStorage
FE --> FE : 9. Set axios default\nheader
FE --> Client : 10. Redirect to Dashboard

note bottom of BE
  JWT Token chứa:
  - user._id
  - Expiration time (7 days)
end note

@enduml
```

### 4.4. Data Flow - Schedule CRUD

```plantuml
@startuml DFD_Schedule_CRUD
!theme plain

title Data Flow - Schedule CRUD Operations

actor "User" as User #LightBlue
rectangle "React\nComponents" as React #LightGreen
rectangle "API Service\n(Axios)" as API #Yellow
rectangle "Express\nRouter" as Router #Orange
rectangle "Schedule\nController" as Controller #Red
database "MongoDB\n(Schedules)" as DB #LightGray

== CREATE ==
User -> React : Nhập thông tin lịch trình
React -> API : scheduleAPI.create(data)
API -> Router : POST /api/schedules
Router -> Controller : createSchedule(req, res)
Controller -> DB : Schedule.save()
DB --> Controller : New Schedule
Controller --> Router : res.status(201).json()
Router --> API : Response
API --> React : Schedule data
React --> User : Hiển thị thành công

== READ ==
User -> React : Mở trang danh sách
React -> API : scheduleAPI.getAll(params)
API -> Router : GET /api/schedules
Router -> Controller : getAllSchedules(req, res)
Controller -> DB : Schedule.find({user: userId})
DB --> Controller : Array of Schedules
Controller --> Router : res.json(schedules)
Router --> API : Response
API --> React : Schedules array
React --> User : Hiển thị danh sách

== UPDATE ==
User -> React : Sửa lịch trình
React -> API : scheduleAPI.update(id, data)
API -> Router : PUT /api/schedules/:id
Router -> Controller : updateSchedule(req, res)
Controller -> DB : Schedule.findOneAndUpdate()
DB --> Controller : Updated Schedule
Controller --> Router : res.json(schedule)
Router --> API : Response
API --> React : Updated data
React --> User : Hiển thị đã cập nhật

== DELETE ==
User -> React : Xác nhận xóa
React -> API : scheduleAPI.delete(id)
API -> Router : DELETE /api/schedules/:id
Router -> Controller : deleteSchedule(req, res)
Controller -> DB : Schedule.findOneAndDelete()
DB --> Controller : Deleted confirmation
Controller --> Router : res.json({message})
Router --> API : Response
API --> React : Success message
React --> User : Cập nhật danh sách

@enduml
```

---

## 5. Sơ Đồ Sequence

### 5.1. Sequence - Đăng Nhập

```plantuml
@startuml Sequence_Login
!theme plain

title Sequence Diagram - Đăng nhập

actor User as U
participant "Login Page" as LP
participant "AuthContext" as AC
participant "Axios" as AX
participant "Express Server" as ES
participant "Auth Middleware" as AM
participant "Auth Controller" as ACT
database "MongoDB" as DB

U -> LP : Nhập email, password
U -> LP : Click "Đăng nhập"
LP -> AC : login(email, password)
AC -> AX : POST /api/auth/login

AX -> ES : HTTP Request
ES -> ACT : login(req, res)

ACT -> DB : User.findOne({email}).select('+password')
DB --> ACT : User document

alt User không tồn tại
    ACT --> AX : 401 {message: "Email hoặc mật khẩu không đúng"}
    AX --> AC : Error response
    AC --> LP : Throw error
    LP --> U : Hiển thị lỗi
else User tồn tại
    ACT -> ACT : user.comparePassword(password)
    
    alt Mật khẩu sai
        ACT --> AX : 401 {message: "Email hoặc mật khẩu không đúng"}
        AX --> AC : Error response
        AC --> LP : Throw error
        LP --> U : Hiển thị lỗi
    else Mật khẩu đúng
        alt Tài khoản bị khóa
            ACT --> AX : 401 {message: "Tài khoản đã bị khóa"}
            AX --> AC : Error response
            AC --> LP : Throw error
            LP --> U : Hiển thị lỗi
        else Tài khoản active
            ACT -> ACT : generateToken(user._id)
            ACT --> AX : 200 {token, user}
            AX --> AC : Success response
            AC -> AC : localStorage.setItem('token', token)
            AC -> AC : setUser(user)
            AC -> AX : Set Authorization header
            AC --> LP : Success
            LP --> U : Redirect to Dashboard
        end
    end
end

@enduml
```

### 5.2. Sequence - Thêm Lịch Trình

```plantuml
@startuml Sequence_CreateSchedule
!theme plain

title Sequence Diagram - Thêm lịch trình

actor User as U
participant "Home Page" as HP
participant "ScheduleForm" as SF
participant "scheduleAPI" as API
participant "Express Server" as ES
participant "Auth Middleware" as AM
participant "Schedule Controller" as SC
database "MongoDB" as DB

U -> HP : Click nút "+ Thêm"
HP -> SF : Mở form (showForm = true)
SF --> U : Hiển thị form trống

U -> SF : Nhập thông tin lịch trình
U -> SF : Click "Lưu"

SF -> SF : handleSubmit(e)
SF -> SF : Validate & prepare data
SF -> HP : onSubmit(data)

HP -> API : scheduleAPI.create(data)
API -> ES : POST /api/schedules\n+ Authorization: Bearer token

ES -> AM : protect middleware
AM -> AM : Extract token from header
AM -> AM : verifyToken(token)

alt Token không hợp lệ
    AM --> API : 401 Unauthorized
    API --> HP : Error
    HP --> U : Redirect to Login
else Token hợp lệ
    AM -> DB : User.findById(decoded.id)
    DB --> AM : User document
    AM -> AM : req.user = user
    AM -> SC : next()
    
    SC -> SC : createSchedule(req, res)
    SC -> SC : scheduleData = {...req.body, user: req.user.id}
    SC -> DB : new Schedule(scheduleData).save()
    DB --> SC : New schedule document
    SC --> API : 201 {schedule}
    API --> HP : Success response
    
    HP -> HP : setShowForm(false)
    HP -> API : scheduleAPI.getAll()
    API -> ES : GET /api/schedules
    ES --> API : Updated schedules list
    API --> HP : Schedules array
    HP -> HP : setSchedules(data)
    HP --> U : Hiển thị toast "Thêm thành công"
    HP --> U : Cập nhật danh sách
end

@enduml
```

### 5.3. Sequence - Admin Khóa User

```plantuml
@startuml Sequence_AdminToggleUser
!theme plain

title Sequence Diagram - Admin khóa/mở khóa user

actor Admin as A
participant "AdminPage" as AP
participant "Axios" as AX
participant "Express Server" as ES
participant "Auth Middleware" as AM
participant "Admin Middleware" as ADM
participant "Admin Controller" as AC
database "MongoDB" as DB

A -> AP : Click "Khóa/Mở khóa" user
AP -> AX : PUT /api/admin/users/:id/toggle-status

AX -> ES : HTTP Request + Bearer Token

ES -> AM : protect middleware
AM -> AM : Verify JWT Token
AM -> DB : Find user by token
DB --> AM : Admin user
AM -> AM : req.user = adminUser

AM -> ADM : admin middleware
ADM -> ADM : Check req.user.role

alt Không phải admin
    ADM --> AX : 403 {message: "Chỉ admin mới có quyền"}
    AX --> AP : Error response
    AP --> A : Toast error
else Là admin
    ADM -> AC : toggleUserStatus(req, res)
    
    AC -> AC : Check req.user._id !== req.params.id
    
    alt Đang khóa chính mình
        AC --> AX : 400 {message: "Không thể khóa tài khoản của chính mình"}
        AX --> AP : Error
        AP --> A : Toast error
    else Khóa user khác
        AC -> DB : User.findById(req.params.id)
        DB --> AC : Target user
        
        alt User không tồn tại
            AC --> AX : 404 {message: "Không tìm thấy user"}
        else User tồn tại
            AC -> AC : user.isActive = !user.isActive
            AC -> DB : user.save()
            DB --> AC : Updated user
            AC --> AX : 200 {message, user}
            AX --> AP : Success
            AP -> AP : loadUsers() - Refresh list
            AP --> A : Toast "Cập nhật thành công"
        end
    end
end

@enduml
```

---

## 6. Sơ Đồ Class

### 6.1. Class Diagram - Backend Models

```plantuml
@startuml Class_Models
!theme plain

title Class Diagram - Backend Models

class User {
  -_id: ObjectId
  -name: String
  -email: String
  -password: String
  -avatar: String
  -timezone: String
  -role: String
  -isActive: Boolean
  -createdAt: Date
  -updatedAt: Date
  --
  +comparePassword(candidatePassword): Boolean
  +toJSON(): Object
}

class Schedule {
  -_id: ObjectId
  -user: ObjectId <<ref: User>>
  -title: String
  -description: String
  -startTime: Date
  -endTime: Date
  -priority: String
  -status: String
  -category: String
  -tags: String[]
  -isRecurring: Boolean
  -recurringType: String
  -recurringEndDate: Date
  -parentScheduleId: ObjectId
  -createdAt: Date
  -updatedAt: Date
}

enum Role {
  user
  admin
}

enum Priority {
  Cao
  Trung bình
  Thấp
}

enum Status {
  Chưa hoàn thành
  Đang thực hiện
  Đã hoàn thành
}

enum RecurringType {
  daily
  weekly
  monthly
}

User "1" --> "*" Schedule : owns
User --> Role
Schedule --> Priority
Schedule --> Status
Schedule --> RecurringType

note right of User
  password được hash
  bằng bcrypt trước
  khi lưu vào DB
end note

note right of Schedule
  Index trên title, description
  cho full-text search
end note

@enduml
```

### 6.2. Class Diagram - Frontend Components

```plantuml
@startuml Class_Components
!theme plain

title Class Diagram - Frontend React Components

package "Pages" {
  class App {
    +render(): JSX
  }
  
  class Dashboard {
    -sidebarOpen: boolean
    +handleLogout(): void
    +render(): JSX
  }
  
  class Home {
    -schedules: Schedule[]
    -filteredSchedules: Schedule[]
    -showForm: boolean
    -editingSchedule: Schedule
    -filters: Object
    -searchKeyword: string
    +loadSchedules(): Promise
    +applyFilters(): void
    +handleAddSchedule(): Promise
    +handleUpdateSchedule(): Promise
    +handleDeleteSchedule(): Promise
  }
  
  class CalendarPage {
    -schedules: Schedule[]
    -selectedDate: Date
    +loadSchedules(): Promise
  }
  
  class StatsPage {
    -stats: Object
    -loading: boolean
    +fetchStats(): Promise
  }
  
  class AdminPage {
    -stats: Object
    -users: User[]
    -search: string
    -roleFilter: string
    +loadStats(): Promise
    +loadUsers(): Promise
    +handleToggleStatus(): Promise
    +handleChangeRole(): Promise
    +handleDeleteUser(): Promise
  }
  
  class Profile {
    -formData: Object
    +handleUpdateProfile(): Promise
    +handleUploadAvatar(): Promise
    +handleChangePassword(): Promise
  }
}

package "Components" {
  class ScheduleList {
    +schedules: Schedule[]
    +onEdit: Function
    +onDelete: Function
    +onStatusChange: Function
  }
  
  class ScheduleForm {
    +schedule: Schedule
    +onSubmit: Function
    +onCancel: Function
    -formData: Object
    +handleChange(): void
    +handleSubmit(): void
  }
  
  class Calendar {
    +schedules: Schedule[]
    +selectedDate: Date
    +onDateSelect: Function
    -currentMonth: Date
    +getDaysInMonth(): Date[]
    +getSchedulesForDay(): Schedule[]
  }
  
  class FilterBar {
    +filters: Object
    +onFilterChange: Function
  }
  
  class SearchBar {
    +onSearch: Function
    -keyword: string
  }
  
  class ExportButton {
    -showModal: boolean
    -exportData: Object
    +exportToPDF(): Promise
    +exportToCSV(): Promise
  }
}

package "Context" {
  class AuthContext {
    -user: User
    -loading: boolean
    -token: string
    +login(): Promise
    +register(): Promise
    +logout(): void
    +updateUser(): void
  }
}

package "Services" {
  class scheduleAPI {
    {static} +getAll(): Promise
    {static} +getById(): Promise
    {static} +create(): Promise
    {static} +update(): Promise
    {static} +delete(): Promise
    {static} +search(): Promise
  }
}

App --> Dashboard
Dashboard --> Home
Dashboard --> CalendarPage
Dashboard --> StatsPage
Dashboard --> AdminPage
Dashboard --> Profile

Home --> ScheduleList
Home --> ScheduleForm
Home --> FilterBar
Home --> SearchBar

CalendarPage --> Calendar
CalendarPage --> ScheduleForm

Dashboard --> ExportButton

Home ..> scheduleAPI : uses
CalendarPage ..> scheduleAPI : uses
Dashboard ..> AuthContext : uses

@enduml
```

---

## 7. Sơ Đồ Component

### 7.1. Component Diagram - System Architecture

```plantuml
@startuml Component_Architecture
!theme plain

title Component Diagram - System Architecture

package "Client (Browser)" {
  [React Application] as ReactApp
  
  package "Frontend Components" {
    [Pages] as Pages
    [Components] as Components
    [Context] as Context
    [Services] as Services
    [Hooks] as Hooks
    [Utils] as Utils
  }
  
  ReactApp --> Pages
  ReactApp --> Context
  Pages --> Components
  Pages --> Hooks
  Components --> Services
  Components --> Utils
  Hooks --> Context
}

package "Server" {
  [Express Application] as ExpressApp
  
  package "Backend Modules" {
    [Routes] as Routes
    [Controllers] as Controllers
    [Middleware] as Middleware
    [Models] as Models
    [Utils] as ServerUtils
  }
  
  ExpressApp --> Routes
  Routes --> Middleware
  Routes --> Controllers
  Controllers --> Models
  Middleware --> ServerUtils
}

database "MongoDB Atlas" as MongoDB {
  [Users Collection]
  [Schedules Collection]
}

cloud "External Services" {
  [UI Avatars API] as AvatarAPI
}

ReactApp --> ExpressApp : HTTP/REST API\n(Axios)
Models --> MongoDB : Mongoose ODM
ReactApp --> AvatarAPI : Default avatar

note right of ReactApp
  - React 19
  - Vite
  - Tailwind CSS
  - React Router
end note

note right of ExpressApp
  - Express.js
  - JWT Auth
  - Multer (Upload)
  - CORS
end note

@enduml
```

### 7.2. Component Diagram - API Structure

```plantuml
@startuml Component_API
!theme plain

title Component Diagram - REST API Structure

package "API Endpoints" {
  
  package "/api/auth" {
    [POST /register] as AuthRegister
    [POST /login] as AuthLogin
    [GET /me] as AuthMe
    [PUT /profile] as AuthProfile
    [POST /upload-avatar] as AuthAvatar
    [PUT /change-password] as AuthPassword
  }
  
  package "/api/schedules" {
    [GET /] as ScheduleList
    [GET /:id] as ScheduleGet
    [POST /] as ScheduleCreate
    [PUT /:id] as ScheduleUpdate
    [DELETE /:id] as ScheduleDelete
    [GET /search] as ScheduleSearch
    [GET /stats/dashboard] as ScheduleStats
  }
  
  package "/api/admin" {
    [GET /stats] as AdminStats
    [GET /users] as AdminUsers
    [GET /users/:id] as AdminUserDetail
    [PUT /users/:id/role] as AdminRole
    [PUT /users/:id/toggle-status] as AdminToggle
    [DELETE /users/:id] as AdminDelete
  }
}

package "Middleware" {
  [protect] as Protect
  [admin] as Admin
  [upload] as Upload
}

package "Controllers" {
  [authController] as AuthCtrl
  [scheduleController] as ScheduleCtrl
  [adminController] as AdminCtrl
}

' Auth routes
AuthRegister --> AuthCtrl
AuthLogin --> AuthCtrl
AuthMe --> Protect
AuthMe --> AuthCtrl
AuthProfile --> Protect
AuthProfile --> AuthCtrl
AuthAvatar --> Protect
AuthAvatar --> Upload
AuthAvatar --> AuthCtrl
AuthPassword --> Protect
AuthPassword --> AuthCtrl

' Schedule routes (all protected)
ScheduleList --> Protect
ScheduleList --> ScheduleCtrl
ScheduleGet --> Protect
ScheduleGet --> ScheduleCtrl
ScheduleCreate --> Protect
ScheduleCreate --> ScheduleCtrl
ScheduleUpdate --> Protect
ScheduleUpdate --> ScheduleCtrl
ScheduleDelete --> Protect
ScheduleDelete --> ScheduleCtrl
ScheduleSearch --> Protect
ScheduleSearch --> ScheduleCtrl
ScheduleStats --> Protect
ScheduleStats --> ScheduleCtrl

' Admin routes (protected + admin)
AdminStats --> Protect
AdminStats --> Admin
AdminStats --> AdminCtrl
AdminUsers --> Protect
AdminUsers --> Admin
AdminUsers --> AdminCtrl
AdminUserDetail --> Protect
AdminUserDetail --> Admin
AdminUserDetail --> AdminCtrl
AdminRole --> Protect
AdminRole --> Admin
AdminRole --> AdminCtrl
AdminToggle --> Protect
AdminToggle --> Admin
AdminToggle --> AdminCtrl
AdminDelete --> Protect
AdminDelete --> Admin
AdminDelete --> AdminCtrl

@enduml
```

---

## 📝 Ghi Chú

### Cách sử dụng PlantUML

1. **Online**: Truy cập [PlantUML Web Server](http://www.plantuml.com/plantuml/uml/)
2. **VS Code**: Cài extension "PlantUML"
3. **IntelliJ**: Cài plugin "PlantUML Integration"

### Render sơ đồ

Copy code PlantUML (phần nằm giữa `@startuml` và `@enduml`) và paste vào công cụ PlantUML để render thành hình ảnh.

---

*Tài liệu cập nhật: Tháng 12/2025*
