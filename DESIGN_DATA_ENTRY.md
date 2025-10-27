# Thiết kế Hệ thống Nhập liệu theo Role

## 1. Phân quyền Role

### Nhóm Role:
- **Team Sản Phẩm**: SP1, SP2, SP3 (gộp chung)
- **ĐVKD**: ĐHKD + ĐVKD (gộp chung) 
- **TCKT**: Tài chính kế toán
- **CSKH**: Chăm sóc khách hàng
- **R&D**: Nghiên cứu phát triển
- **Admin**: Quản trị hệ thống (full quyền)

---

## 2. Thiết kế Dữ liệu Nhập & Công thức Tính

### 🎯 **KẾ HOẠCH (Planning)**
**Role nhập:** ĐVKD, Admin

**Dữ liệu cơ bản nhập:**
- Năm, Quý, Tháng
- Chỉ tiêu doanh thu (VNĐ)
- Chỉ tiêu lợi nhuận (VNĐ)
- Chỉ tiêu số khách
- Đơn vị phụ trách

**Công thức tính tự động:**
- Lãi gộp ước tính = Doanh thu - (Doanh thu × 0.7) *(giả định cost ratio 70%)*
- Tổng kế hoạch năm = SUM(các quý trong năm)

---

### 📊 **DOANH THU THỰC TẾ (Actual Revenue)**
**Role nhập:** ĐVKD, Admin

**Dữ liệu cơ bản nhập:**
- Ngày/Tuần/Tháng
- Loại khách (FIT, GIT, Inbound, Outbound)
- Số lượng khách
- Doanh thu (VNĐ)
- Chi phí (VNĐ)

**Công thức tính tự động:**
- Lợi nhuận = Doanh thu - Chi phí
- Biên lợi nhuận (%) = (Lợi nhuận / Doanh thu) × 100
- Tổng theo loại khách = SUM GROUP BY loại khách
- % Hoàn thành kế hoạch = (Doanh thu thực tế / Chỉ tiêu) × 100

---

### 😊 **NPS & KHÁCH HÀNG (Customer Satisfaction)**
**Role nhập:** CSKH, Admin

**Dữ liệu cơ bản nhập:**
- Ngày khảo sát
- Mã khách hàng
- Điểm NPS (0-10)
- Loại tour đã đi (FIT/GIT/Inbound/Outbound)
- Khách mới / Khách quay lại

**Công thức tính tự động:**
- Promoters = COUNT(điểm 9-10)
- Passives = COUNT(điểm 7-8)
- Detractors = COUNT(điểm 0-6)
- NPS Score = ((Promoters - Detractors) / Tổng phản hồi) × 100
- Tỷ lệ khách quay lại (%) = (Số khách quay lại / Tổng khách) × 100

---

### ⚠️ **KHIẾU NẠI (Complaints)**
**Role nhập:** CSKH, Admin

**Dữ liệu cơ bản nhập:**
- Ngày tiếp nhận
- Mã khách hàng
- Loại khiếu nại (Dịch vụ, Lịch trình, Giá cả, Khác)
- Mức độ (Thấp, Trung bình, Cao)
- Ngày giải quyết (nullable)
- Trạng thái (Đang xử lý, Đã giải quyết, Đóng)

**Công thức tính tự động:**
- Thời gian xử lý (giờ) = Ngày giải quyết - Ngày tiếp nhận
- Tỷ lệ xử lý <48h = COUNT(thời gian ≤ 48h) / Tổng đã giải quyết × 100
- Tỷ lệ giải quyết = COUNT(Đã giải quyết) / Tổng khiếu nại × 100

---

### 💰 **TÀI CHÍNH (Financial Metrics)**
**Role nhập:** TCKT, Admin

**Dữ liệu cơ bản nhập:**
- Năm, Tháng
- Chi phí vận hành (VNĐ)
- Chi phí marketing (VNĐ)
- Chi phí nhân sự (VNĐ)
- Chi phí khác (VNĐ)
- Đầu tư công nghệ (OTA, CRM, API Hub) - VNĐ

**Công thức tính tự động:**
- Tổng chi phí = Chi phí vận hành + Marketing + Nhân sự + Khác
- EBITDA = Doanh thu - Chi phí vận hành
- EBITDA Margin (%) = (EBITDA / Doanh thu) × 100
- Operating Ratio (%) = (Chi phí vận hành / Doanh thu) × 100
- ROI OTA (%) = ((Doanh thu từ OTA - Chi phí OTA) / Chi phí OTA) × 100
- ROI CRM (%) = ((Doanh thu tăng thêm - Chi phí CRM) / Chi phí CRM) × 100
- Payback Period (tháng) = Đầu tư ban đầu / (Lợi nhuận tăng thêm/tháng)

---

### ⚡ **RủI RO (Risk Indicators)**
**Role nhập:** ĐVKD, TCKT, Admin

**Dữ liệu cơ bản nhập:**
- Năm, Tháng
- Số tour bị hủy
- Tổng số tour
- Tổng tiền hủy/phạt (VNĐ)
- Giá vé máy bay trung bình (USD)
- Chỉ số rủi ro thị trường (1-10) *(có thể từ nguồn bên ngoài hoặc đánh giá thủ công)*

**Công thức tính tự động:**
- Tỷ lệ hủy tour (%) = (Số tour hủy / Tổng tour) × 100
- Chi phí hủy trung bình = Tổng tiền hủy / Số tour hủy
- Market Risk Index = Giá trị nhập vào (1-10)
- Trend giá vé = So sánh với tháng trước

---

### 🎯 **CHIẾN DỊCH (Campaigns)**
**Role nhập:** ĐVKD, Team Sản Phẩm, Admin

**Dữ liệu cơ bản nhập:**
- Tên chiến dịch
- Ngày bắt đầu, Ngày kết thúc
- Chỉ tiêu doanh thu (VNĐ)
- Chỉ tiêu số khách
- Doanh thu thực tế (VNĐ) - cập nhật liên tục
- Lợi nhuận thực tế (VNĐ) - cập nhật liên tục
- Số khách thực tế - cập nhật liên tục
- Chi phí marketing (VNĐ)
- Trạng thái (Active, Completed, Cancelled)

**Công thức tính tự động:**
- % Hoàn thành DT = (Doanh thu thực tế / Chỉ tiêu DT) × 100
- % Hoàn thành khách = (Số khách thực tế / Chỉ tiêu khách) × 100
- ROI chiến dịch = ((Lợi nhuận - Chi phí marketing) / Chi phí marketing) × 100
- Chi phí Marketing/DT (%) = (Chi phí marketing / Doanh thu) × 100
- Tổng doanh thu các chiến dịch Active = SUM(actualRevenue WHERE status='Active')

---

## 3. Mô hình Dữ liệu Mới

### Bảng: `actual_revenue` (Doanh thu thực tế)
```typescript
- id: varchar (UUID)
- date: date
- customerType: text (FIT, GIT, Inbound, Outbound)
- customerCount: integer
- revenue: decimal(15,2)
- cost: decimal(15,2)
- profit: decimal(15,2) [computed]
- profitMargin: decimal(5,2) [computed %]
- responsibleRole: text
```

### Bảng: `nps_responses` (Phản hồi NPS từng khách)
```typescript
- id: varchar (UUID)
- surveyDate: date
- customerId: text
- npsScore: integer (0-10)
- tourType: text (FIT/GIT/Inbound/Outbound)
- isReturningCustomer: boolean
- responsibleRole: text
```

### Bảng: `complaints` (Khiếu nại)
```typescript
- id: varchar (UUID)
- receivedDate: timestamp
- customerId: text
- complaintType: text (Dịch vụ, Lịch trình, Giá cả, Khác)
- severity: text (Thấp, Trung bình, Cao)
- resolvedDate: timestamp (nullable)
- status: text (Đang xử lý, Đã giải quyết, Đóng)
- resolutionTimeHours: integer [computed]
- responsibleRole: text
```

### Bảng: `financial_inputs` (Đầu vào tài chính)
```typescript
- id: varchar (UUID)
- year: integer
- month: integer
- operatingCost: decimal(15,2)
- marketingCost: decimal(15,2)
- personnelCost: decimal(15,2)
- otherCost: decimal(15,2)
- otaInvestment: decimal(15,2)
- crmInvestment: decimal(15,2)
- apiHubInvestment: decimal(15,2)
- responsibleRole: text
```

### Bảng: `risk_inputs` (Đầu vào rủi ro)
```typescript
- id: varchar (UUID)
- year: integer
- month: integer
- cancelledTours: integer
- totalTours: integer
- cancellationCost: decimal(15,2)
- avgFlightPrice: decimal(10,2) (USD)
- marketRiskIndex: decimal(3,1) (1-10)
- responsibleRole: text
```

---

## 4. Tổng kết Logic Tính toán

### Dashboard Financial sẽ lấy từ:
- `financial_inputs` → tính EBITDA, Operating Ratio, ROI
- `actual_revenue` → tính tổng doanh thu, lợi nhuận theo quý
- `campaigns` → tính ROI dự án số

### Dashboard Risk sẽ lấy từ:
- `risk_inputs` → tính tỷ lệ hủy tour, giá vé TB, chi phí hủy

### Dashboard Planning sẽ lấy từ:
- `plans` (đã có) → hiển thị kế hoạch
- So sánh với `actual_revenue` để tính % hoàn thành

### Dashboard Customers sẽ lấy từ:
- `nps_responses` → tính NPS Score, Promoters/Passives/Detractors
- `actual_revenue` → tính số lượng khách, phân bổ theo loại
- `complaints` → tính tỷ lệ xử lý khiếu nại

### Dashboard Campaigns sẽ lấy từ:
- `campaigns` (đã có) → hiển thị và tính toán ROI, % hoàn thành

---

## 5. Form Nhập liệu trong Admin

### Tab "Doanh thu thực tế" - ĐVKD
- Ngày, Loại khách, Số khách, Doanh thu, Chi phí

### Tab "Kế hoạch" - ĐVKD  
- Năm, Quý, Tháng, Chỉ tiêu DT, Chỉ tiêu LN, Chỉ tiêu Khách

### Tab "NPS & Khách hàng" - CSKH
- Ngày, Mã KH, Điểm NPS (0-10), Loại tour, Khách mới/cũ

### Tab "Khiếu nại" - CSKH
- Ngày tiếp nhận, Mã KH, Loại, Mức độ, Ngày giải quyết, Trạng thái

### Tab "Tài chính" - TCKT
- Năm, Tháng, Chi phí vận hành, Marketing, Nhân sự, Đầu tư công nghệ

### Tab "Rủi ro" - ĐVKD, TCKT
- Năm, Tháng, Số tour hủy, Tổng tour, Tiền hủy, Giá vé TB, Market Risk

### Tab "Chiến dịch" - Team Sản Phẩm, ĐVKD
- Tên, Ngày, Chỉ tiêu, Thực tế, Chi phí marketing, Trạng thái

---

## 6. Next Steps

1. ✅ Thiết kế đã hoàn thành
2. ⏳ Cập nhật database schema
3. ⏳ Tạo 7 form nhập liệu
4. ⏳ Cập nhật backend API
5. ⏳ Cập nhật dashboard pages với logic tính toán
6. ⏳ Testing
