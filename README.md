# Đo lường Hiệu suất thiết bị tổng thể (OEE) và giảm thời gian dừng máy

> **Nhóm chuyên môn:** Sản xuất, Chất lượng, ISO & An toàn | **Kho độc lập:** `vbc-official/mfg-oee-downtime-optimization` | **Giấy phép:** MIT

Thiết lập hệ thống thu thập dữ liệu, tính toán chuẩn xác chỉ số OEE (Availability x Performance x Quality), phân tích 6 tổn thất lớn của thiết bị và triển khai giải pháp giảm dừng máy không kế hoạch.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Đo lường Hiệu suất thiết bị tổng thể (OEE) và giảm thời gian dừng máy** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Nhà máy muốn tăng sản lượng đầu ra trên hệ thống máy móc hiện hữu trước khi quyết định đầu tư thêm thiết bị mới.
- Quản đốc và Bảo trì cần biết chính xác máy đang mất công suất ở đâu: dừng hỏng hóc, đổi mã lâu, chạy chậm hay lỗi phế phẩm.
- Cần thiết lập KPI hiệu suất thiết bị minh bạch theo ca làm việc và theo dõi hiệu quả các dự án cải tiến SMED hoặc TPM.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mfg-oee-downtime-optimization` để thực hiện: Đo lường Hiệu suất thiết bị tổng thể (OEE) và giảm thời gian dừng máy."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Đo lường Hiệu suất thiết bị tổng thể (OEE) và giảm thời gian dừng máy."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Đo lường Hiệu suất thiết bị tổng thể (OEE) và giảm thời gian dừng máy."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Phương pháp luận OEE chuẩn quốc tế của JIPM (Japan Institute of Plant Maintenance) trong hệ thống Bảo trì năng suất toàn diện (TPM).
- Tiêu chuẩn ISO 22400-2 về các chỉ số hiệu suất vận hành sản xuất (KPIs for Manufacturing Operations Management).
- Mô hình 6 tổn thất lớn (Six Big Losses) và kỹ thuật chuyển đổi nhanh SMED (Single-Minute Exchange of Die).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thời gian ca làm việc kế hoạch** | Tổng thời gian phân bổ cho máy chạy trong ca, trừ đi thời gian nghỉ ăn ca, họp đầu ca hoặc dừng theo kế hoạch không có đơn hàng. |
| **Nhật ký dừng máy (Downtime Log)** | Thời điểm bắt đầu - kết thúc, tổng số phút dừng và mã nguyên nhân dừng máy (hỏng cơ, điện, thiếu phôi, đổi mã). |
| **Tốc độ thiết kế chuẩn (Ideal Cycle Time)** | Thời gian chu kỳ lý tưởng để sản xuất 1 sản phẩm hoặc sản lượng tối đa/giờ theo thông số nhà sản xuất máy. |
| **Sản lượng thực tế và sản lượng đạt** | Tổng số lượng sản phẩm máy đã chạy ra (Total Count) và số lượng đạt chất lượng lần đầu (Good Count), tách riêng phế phẩm và hàng sửa. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thời gian ca làm việc kế hoạch": "<Tổng thời gian phân bổ cho máy chạy trong ca, tr>",
  "Nhật ký dừng máy (Downtime Log)": "<Thời điểm bắt đầu - kết thúc, tổng số phút dừng >",
  "Tốc độ thiết kế chuẩn (Ideal Cycle Time)": "<Thời gian chu kỳ lý tưởng để sản xuất 1 sản phẩm>",
  "Sản lượng thực tế và sản lượng đạt": "<Tổng số lượng sản phẩm máy đã chạy ra (Total Cou>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Chuẩn hóa định nghĩa thời gian và bộ mã nguyên nhân dừng máy
  - Thống nhất công thức phân tách Thời gian dừng theo kế hoạch (Planned Downtime) và Thời gian dừng ngoài kế hoạch (Unplanned Downtime) để tránh làm đẹp số liệu.
  - Ban hành danh mục mã lỗi dừng máy (Downtime Reason Codes) gồm: Hỏng thiết bị, Chuyển đổi mã/cài đặt máy, Thiếu nguyên liệu, Chờ QC, Dừng nhỏ.

### Bước 2: Thiết lập biểu mẫu hoặc hệ thống ghi nhận dữ liệu tại máy
  - Bố trí bảng ghi nhật ký vận hành tại từng máy trọng điểm (hoặc kết nối PLC/SCADA/MES) để công nhân ghi nhận ngay thời gian dừng và sản lượng cuối ca.
  - Kiểm tra độ chính xác của tốc độ chu kỳ lý tưởng (Ideal Cycle Time) cho từng mã hàng trên từng máy cụ thể.

### Bước 3: Tính toán 3 thành phần A, P, Q và chỉ số OEE
  - Tính Availability (Mức độ sẵn sàng), Performance (Hiệu suất tốc độ) và Quality (Tỷ lệ chất lượng) theo từng ca, từng ngày và từng máy.
  - Nhân 3 thành phần để ra chỉ số OEE tổng hợp và đối chiếu với chuẩn ngành hoặc mục tiêu nội bộ.

### Bước 4: Phân tích Pareto 6 tổn thất lớn và xác định nút thắt
  - Vẽ biểu đồ Pareto theo số phút dừng máy và số lượng tổn thất để tìm ra 20% nguyên nhân gây ra 80% thời gian mất mát.
  - Phân loại tổn thất thuộc trách nhiệm Bảo trì (hỏng máy), Kỹ thuật (tốc độ chậm, lỗi quy trình), Kế hoạch (chờ phôi, đổi mã nhiều) hay Vận hành.

### Bước 5: Triển khai hành động cải tiến giảm dừng máy và duy trì
  - Áp dụng SMED để tách các bước chuẩn bị khuôn/vật tư ra ngoài thời gian dừng máy (External Setup), rút ngắn thời gian chuyển đổi mã hàng.
  - Thực hiện khắc phục sự cố lặp lại (PM/TPM) cho top 3 lỗi hỏng máy hàng đầu và đánh giá lại xu hướng OEE hằng tuần.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Availability (A) = Thời gian chạy máy thực tế (Run Time) / Thời gian sản xuất kế hoạch (Planned Production Time).
- Performance (P) = (Ideal Cycle Time x Tổng sản lượng chạy ra) / Thời gian chạy máy thực tế (Run Time). Đảm bảo P <= 100% (nếu vượt 100% phải rà lại Ideal Cycle Time).
- Quality (Q) = Sản lượng đạt chuẩn ngay lần đầu (Good Count) / Tổng sản lượng chạy ra (Total Count).
- OEE = A x P x Q (Ví dụ: A = 85%, P = 90%, Q = 98% => OEE = 74.97%).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Đưa thời gian đổi mã hàng hoặc hỏng máy nhẹ vào mục 'dừng kế hoạch' để làm tăng giả tạo chỉ số Availability.
- [!] Dùng tốc độ máy thực tế cũ làm chuẩn thay vì tốc độ thiết kế tối ưu, khiến Performance vượt quá 100% và che giấu tổn thất chạy chậm.
- [!] Chỉ tính OEE trung bình cho cả nhà máy mà không tính riêng cho máy nút thắt cổ chai (Bottleneck), dẫn đến cải tiến dàn trải không tăng sản lượng chung.

### Checklist đầu ra bắt buộc
- [ ] Bộ quy chuẩn định nghĩa thời gian và bảng mã nguyên nhân dừng máy (Downtime Reason Code List).
- [ ] Bảng tính hoặc Dashboard theo dõi OEE (A, P, Q) theo ngày/tuần/ca và theo từng máy trọng yếu.
- [ ] Biểu đồ Pareto phân tích Top 5 nguyên nhân gây dừng máy và tổn thất năng suất lớn nhất.
- [ ] Kế hoạch hành động cải tiến (giảm đổi mã SMED, sửa lỗi lặp lại) kèm mục tiêu tăng % OEE cụ thể.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mfg-oee-downtime-optimization.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mfg-oee-downtime-optimization` (Windows) hoặc `~/.gemini/config/plugins/mfg-oee-downtime-optimization` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mfg-oee-downtime-optimization/` vào `.agents/skills/mfg-oee-downtime-optimization` hoặc `.claude/skills/mfg-oee-downtime-optimization`.

### Cấu trúc tệp trong Repository
```text
mfg-oee-downtime-optimization/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mfg-oee-downtime-optimization/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
