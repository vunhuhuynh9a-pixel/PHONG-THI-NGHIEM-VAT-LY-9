# Hướng dẫn cho giáo viên

## 1. Mở trang

**Có mạng (GitHub Pages):** trong kho GitHub vào *Settings → Pages*, mục *Source* chọn *Deploy from a branch*, chọn nhánh `main`, thư mục `/ (root)`, bấm *Save*. Vài phút sau trang chạy ở địa chỉ GitHub hiện ra tại đó.

**Phòng học không có mạng:** chọn một trong hai cách.
- Mở trang một lần ở nơi có mạng. Lần sau mất mạng vẫn mở lại được trên chính máy và trình duyệt đó.
- Chép cả thư mục vào USB rồi mở `index.html`.

## 2. Dùng trên lớp (phòng A1)

1. Mỗi nhóm bấm **Tên nhóm**, ghi mã lớp và tên nhóm. Không cần họ tên học sinh.
2. Mục **Thí nghiệm**: kéo đèn, bấm **Ghi số liệu** ở các góc 20°, 40°, 60°, 80°, rồi nhận xét bảng.
3. Bật **Tự đọc góc r trên thước** để học sinh tập đọc vòng chia độ.
4. Bật **Nền sáng** nếu phòng nhiều ánh sáng, máy chiếu mờ.
5. Mục **Phiếu học tập**: 10 câu tự chấm, mỗi nhóm nhận số liệu khác nhau.

Cách tính điểm mỗi câu: đúng lần đầu 1 điểm, lần hai 0,5 điểm, lần ba 0,25 điểm; sai ba lần thì hiện lời giải và được 0 điểm. Xem gợi ý không bị trừ điểm nhưng có đếm số lần.

## 3. Cài máy chủ (không bắt buộc)

Cần khi muốn gom kết quả nhiều máy về một Google Sheet, hoặc bật trợ lí AI.

1. Tạo một Google Sheet mới. Vào *Tiện ích mở rộng → Apps Script*.
2. Xoá mã có sẵn, dán toàn bộ nội dung `may-chu/may-chu.gs`, bấm lưu.
3. Vào *Cài đặt dự án → Thuộc tính tập lệnh*, thêm:
   - `MA_GIAO_VIEN`: mật mã tự đặt, từ 8 kí tự, để xem kết quả.
   - `GEMINI_API_KEY`: khoá lấy ở Google AI Studio. Bỏ trống nếu không dùng AI.
   - `GEMINI_MODEL`: không bắt buộc. Google hay đổi tên model; khi trợ lí AI ngừng trả lời thì điền tên model mới vào đây.
4. Bấm *Triển khai → Tuỳ chọn triển khai mới → Ứng dụng web*. Mục *Thực thi bằng* chọn **Tôi**, mục *Người có quyền truy cập* chọn **Bất kì ai**.
5. Chép địa chỉ kết thúc bằng `/exec`, dán vào `mayChu` trong `chung/cau-hinh.js`.

Không ghi khoá API hay mã giáo viên vào bất kì tệp nào trong kho GitHub. Nếu sửa mã máy chủ về sau, vào *Quản lí bản triển khai* và tạo phiên bản mới thì thay đổi mới có tác dụng.

## 4. Lấy số liệu cho sáng kiến kinh nghiệm

Mở **Trang giáo viên** ở cuối trang chủ, chọn lớp thực nghiệm và lớp đối chứng, lọc theo ngày rồi bấm **Xuất CSV**. Trang chỉ hiện phiếu học sinh đã nộp thật, không tự tạo số liệu.

## 5. An toàn dữ liệu

- Trợ lí AI chỉ nhận câu hỏi, tên phòng và thông số thí nghiệm. Mã lớp và tên nhóm không gửi cho AI.
- Mất mạng hoặc hết lượt AI thì trợ lí tự chuyển sang gợi ý soạn sẵn.
