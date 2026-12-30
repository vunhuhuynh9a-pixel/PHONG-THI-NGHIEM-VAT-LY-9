# ĐẶC TẢ – PHÒNG THÍ NGHIỆM VẬT LÝ 9 ẢO (tích hợp trợ lí AI)

> Bản thiết kế chung cho mọi phiên làm việc. Mỗi phiên mới: đọc hết file này trước khi viết code.
> Người phụ trách: thầy Vũ Như Huynh. Người dùng chính: giáo viên KHTN 9 (chuyên môn Vật lý), trường THCS ở Bình Định (nay thuộc Gia Lai).
> Bộ sách: **KHTN 9 – Kết nối tri thức với cuộc sống**. Mọi nội dung chỉ lấy theo SGK này.

---

## 1. Mục tiêu

Một trang web chạy trên **điện thoại, máy tính bảng, máy tính và máy chiếu**, gồm các phòng thí nghiệm ảo cho phần Vật lý KHTN 9. Học sinh tự thao tác, quan sát, đo đạc, rút ra kiến thức. Có **trợ lí AI** chỉ gợi mở theo SGK.

Sản phẩm phục vụ hai việc:
1. Dạy học thật trên lớp (làm việc theo nhóm 2–4 học sinh, 1 thiết bị/nhóm).
2. Làm lõi cho **sáng kiến kinh nghiệm** (mẫu Hướng dẫn 2110/HD-SGDĐT Bình Định). Vì vậy sản phẩm phải **ghi nhận được kết quả** (điểm phiếu, số thí nghiệm đã làm) để làm số liệu.

## 2. Ba phân hệ và thứ tự làm

| Thứ tự | Phân hệ | Bài SGK | Ghi chú |
|---|---|---|---|
| **1 (làm trước)** | **A. Quang học** + bối cảnh Bình Định | Bài 5 Khúc xạ ánh sáng · Bài 6 Phản xạ toàn phần · Bài 7 Lăng kính · Bài 8 Thấu kính · Bài 9 Thực hành đo tiêu cự · Bài 10 Kính lúp, bài tập thấu kính | Lõi của SKKN. Làm kĩ nhất |
| 2 | **B. Cơ năng** | Bài 2 Động năng, thế năng · Bài 3 Cơ năng · Bài 4 Công và công suất | Dùng lại khung chung |
| 3 | **C. Điện & năng lượng** | Bài 11 Điện trở, định luật Ohm · Bài 12 Đoạn mạch nối tiếp, song song · (Bài 16, 17 Năng lượng) | Dùng lại khung chung |

Khung chung (giao diện, trợ lí AI, phiếu tự chấm, lưu kết quả) làm **cùng phân hệ A**.

## 3. Nội dung từng phân hệ

### A. Quang học (mỗi mục = 1 "phòng thí nghiệm")

**A1. Khúc xạ ánh sáng (Bài 5)**
- Tia sáng từ không khí vào nước/thuỷ tinh và ngược lại. Kéo nguồn sáng để đổi góc tới i; hiện góc khúc xạ r, pháp tuyến, thước đo góc.
- Chọn cặp môi trường (không khí, nước, thuỷ tinh) với chiết suất SGK dùng.
- Bảng ghi số liệu i – r tự động; học sinh nhận xét quan hệ (i tăng → r tăng; ánh sáng vào môi trường chiết quang hơn thì r < i).
- Chiết suất n = c/v; định luật khúc xạ theo đúng cách SGK KNTT 9 trình bày (**kiểm lại cách viết công thức trong SGK trước khi đưa lên giao diện**).

**A2. Phản xạ toàn phần (Bài 6)**
- Ánh sáng đi từ nước/thuỷ tinh ra không khí; tăng i đến khi tia khúc xạ biến mất. Hiện góc tới hạn i_th.
- Ứng dụng: cáp quang (mô phỏng tia sáng chạy zig-zag trong sợi quang); liên hệ đường cáp quang biển, mạng internet ở Quy Nhơn.

**A3. Lăng kính và tán sắc (Bài 7)**
- Tia sáng đơn sắc qua lăng kính: lệch về đáy. Ánh sáng trắng: tách thành dải màu.
- Màu sắc của vật dưới ánh sáng màu (chọn đèn màu, xem vật đổi màu).
- Liên hệ: cầu vồng sau mưa trên biển Quy Nhơn.

**A4. Thấu kính (Bài 8)**
- Thấu kính hội tụ / phân kì; trục chính, quang tâm, tiêu điểm, tiêu cự.
- Các tia đặc biệt (bật/tắt từng tia).
- **Kéo vật dọc trục chính → ảnh tự dựng**, hiện ảnh thật/ảo, cùng chiều/ngược chiều, lớn hơn/nhỏ hơn.
- Lưu ý sư phạm: SGK KNTT 9 cho học sinh tính khoảng cách và chiều cao ảnh bằng **hình học (tam giác đồng dạng)**. Không đưa công thức thấu kính 1/f = 1/d + 1/d′ lên giao diện cho học sinh; chỉ dùng nội bộ để tính toán vẽ hình.

**A5. Thực hành đo tiêu cự (Bài 9)**
- Băng quang học ảo: vật – thấu kính hội tụ – màn. Học sinh dịch màn tìm ảnh rõ nét, đọc thước, ghi bảng số liệu, tính tiêu cự theo cách SGK hướng dẫn.
- Có sai số ngẫu nhiên nhỏ để học sinh tập lấy trung bình.

**A6. Kính lúp (Bài 10)**
- Vật đặt trong khoảng tiêu cự → ảnh ảo, lớn. Số bội giác G = 25/f (f tính bằng cm).
- Liên hệ: ngư dân xem mắt lưới, soi hạt giống, đọc chữ nhỏ trên bao bì.
- Ngân hàng bài tập thấu kính (tính bằng tam giác đồng dạng), mỗi học sinh nhận số liệu khác nhau.

### B. Cơ năng
- **B1** Con lắc / đường trượt: biểu đồ cột Wđ, Wt, W chạy theo thời gian thực; bật/tắt ma sát. Wđ = ½mv², Wt = Ph (P = 10m).
- **B2** Vật rơi, vật ném lên: chọn mốc thế năng.
- **B3** Công và công suất: kéo vật lên cao bằng các cách khác nhau, so sánh A = F.s và P = A/t; liên hệ STEM thang tải vật nặng mini (trong PPCT trường).

### C. Điện & năng lượng
- **C1** Bàn lắp mạch kéo thả: nguồn, khoá, bóng đèn, điện trở, ampe kế, vôn kế. Thấy chuyển động của dòng điện (hạt chạy trong dây). Không chập mạch nguy hiểm: nếu chập thì cảnh báo vui, không "cháy".
- **C2** Định luật Ohm: đổi U, đo I, tự vẽ đồ thị I–U; R = U/I; điện trở dây dẫn R = ρl/S.
- **C3** Đoạn mạch nối tiếp, song song: kiểm chứng I, U, R tương đương.
- **C4** "Điện cho quê mình": thiết kế mạch đèn cho phòng học (bám STEM trong PPCT), nhà, chòi canh hồ tôm dùng điện mặt trời; liên hệ điện gió, điện mặt trời ở Bình Định (Bài 16, 17).

## 4. Bối cảnh Bình Định (lồng vào tình huống, bài tập, hình nền)

Biển Quy Nhơn, Kỳ Co – Eo Gió, ngư dân và nghề lưới, hồ nuôi tôm, cầu vồng trên biển, cáp quang, điện gió và điện mặt trời trong tỉnh. **Mọi địa danh, số liệu thật phải kiểm lại trước khi đưa vào**; không bịa số liệu cụ thể (công suất nhà máy, năm xây dựng…).

## 5. Trợ lí AI (khung chung)

- **Vai trò:** "Trợ lí Vật lý" gợi mở từng bước, **không đưa đáp án ngay**, chỉ dùng kiến thức trong SGK KNTT 9 của bài đang học. Trả lời ngắn, tiếng Việt, xưng "mình – bạn".
- **Ba việc:**
  1. Trả lời câu hỏi của học sinh về thí nghiệm đang làm (biết học sinh đang ở phòng thí nghiệm nào, các thông số đang đặt).
  2. Gợi ý khi học sinh làm sai bài tập (gợi ý mức 1 → mức 2 → mức 3, cuối cùng mới hiện lời giải).
  3. Sinh bài tập số liệu riêng cho từng học sinh (số đẹp, có đáp án để máy chấm).
- **Kĩ thuật:** Google Apps Script làm máy chủ trung gian, gọi Gemini API (khoá API cất trong Script Properties, không để trong code trang web). Prompt hệ thống khoá phạm vi theo bài.
- **An toàn:** không gửi họ tên học sinh lên AI; lọc câu hỏi ngoài phạm vi; giới hạn số câu hỏi mỗi phút.
- **Khi mất mạng hoặc hết lượt AI:** dùng **gợi ý soạn sẵn** cho từng thí nghiệm và bài tập (bắt buộc có), để sản phẩm vẫn dùng được ở lớp không có wifi.

## 6. Phiếu tự chấm và ghi nhận kết quả (khung chung)

- Mỗi phòng thí nghiệm có **phiếu học tập điện tử** (trắc nghiệm, điền số, kéo thả) tự chấm.
- Học sinh/nhóm nhập mã lớp + tên nhóm (không bắt buộc họ tên đầy đủ).
- Kết quả gửi về Google Sheet của giáo viên (cùng máy chủ Apps Script): thời gian, phòng thí nghiệm, điểm, số lần dùng gợi ý.
- Trang giáo viên: xem bảng kết quả theo lớp, xuất CSV → làm số liệu SKKN (so sánh lớp thực nghiệm/đối chứng, trước/sau).
- Không có máy chủ (chưa cấu hình) thì vẫn chơi được, kết quả lưu tạm trên máy.

## 7. Yêu cầu kĩ thuật

- **HTML + CSS + JavaScript thuần**, không cần bước build, chạy thẳng trên **GitHub Pages**.
- Mô phỏng vẽ bằng Canvas hoặc SVG; tính toán vật lý chính xác (có hàm kiểm thử so với tính tay).
- **Dùng tốt trên điện thoại** (chạm, kéo bằng ngón tay), màn hình nhỏ đến máy chiếu; chữ to, tương phản cao.
- Chạy được **không có internet** (trừ trợ lí AI và gửi kết quả). Cân nhắc service worker để mở lại khi mất mạng.
- Âm thanh tạo bằng Web Audio, có nút tắt tiếng.
- Toàn bộ giao diện tiếng Việt, đúng thuật ngữ SGK (tia tới, tia khúc xạ, pháp tuyến, góc tới, góc khúc xạ, tiêu điểm, tiêu cự, quang tâm…).

### Cấu trúc thư mục dự kiến
```
/index.html            – trang chủ: chọn phân hệ, phòng thí nghiệm
/chung/                – khung chung: giao diện, trợ lí AI, phiếu tự chấm, lưu kết quả, âm thanh
/quang/                – phân hệ A (mỗi phòng thí nghiệm 1 file js)
/co/                   – phân hệ B
/dien/                 – phân hệ C
/giao-vien.html        – trang giáo viên: kết quả, xuất CSV, hướng dẫn
/may-chu/may-chu.gs    – Apps Script: trợ lí AI + nhận kết quả
/kiem-thu/             – kiểm thử tính toán vật lý
/DAC-TA.md             – file này
/HUONG-DAN.md          – hướng dẫn cài đặt và sử dụng cho giáo viên
```

## 8. Phong cách giao diện

- Chủ đề "phòng thí nghiệm ven biển": nền xanh biển – cát, điểm nhấn cam san hô; mỗi phân hệ một màu chủ đạo (Quang: tím–lam, Cơ: xanh lá, Điện: vàng–cam).
- Nhân vật dẫn dắt (tự vẽ, nguyên bản) xuất hiện ở trợ lí AI.
- Hiệu ứng mượt nhưng không rối mắt khi chiếu lên màn hình lớn.

## 9. Kiểm tra chất lượng (bắt buộc trước khi bàn giao mỗi phân hệ)

1. So sánh kết quả mô phỏng với tính tay ở ít nhất 5 bộ số liệu mỗi phòng thí nghiệm.
2. Thử trên khung màn hình điện thoại (390×844), máy tính bảng, máy chiếu (1366×768).
3. Rà thuật ngữ và công thức theo SGK KNTT 9.
4. Thử chế độ không có mạng và chế độ chưa cấu hình máy chủ.

## 10. Nguyên tắc chung

- Số liệu trong SKKN phải do giáo viên thu thật từ lớp học; sản phẩm chỉ ghi nhận, không tự sinh số liệu kết quả.
- Không dùng hình ảnh, nhân vật có bản quyền; tự vẽ hoặc dùng hình tự tạo.
- Mỗi phân hệ làm xong: cập nhật mục "Nhật kí tiến độ" bên dưới.

## 11. Nhật kí tiến độ

| Ngày | Phiên | Việc đã làm | Việc tiếp theo |
|---|---|---|---|
| 30/12/2026 | Phiên 0 | Viết đặc tả | Phiên Sản phẩm: làm khung chung + A1, A2 |
| 30/12/2026 | Phiên 1 | Khung chung: trang chủ, phiếu tự chấm (chọn, điền số, kéo thả, gợi ý 3 mức), trợ lí Hải Đăng (gợi ý soạn sẵn + máy chủ AI), lưu và gửi kết quả, trang giáo viên + CSV, chạy khi mất mạng, `may-chu.gs`, bộ kiểm thử. **A1 Khúc xạ ánh sáng** xong, chờ thầy duyệt. Công thức chốt theo KNTT: sin i / sin r = n₂₁ = n₂/n₁; n = c/v; thuỷ tinh 1,5; nước 4/3 (hiện 1,33). | Thầy duyệt A1 → làm A2 Phản xạ toàn phần. Còn chờ: thử máy chủ với tài khoản Google và khoá Gemini thật; đối chiếu Bảng chiết suất trong SGK giấy; nhờ cô dạy KHTN 9 đọc lại 10 câu phiếu A1. |

### Ghi chú cho phiên sau
- Thêm một phòng: tạo `quang/aN-….js` gọi `Khung.dangKi({...})` theo mẫu `a1-khuc-xa.js`; thêm thẻ script vào `index.html`; thêm tệp vào `TEP` và tăng `PHIEN_BAN` trong `sw.js`; thêm mục kiến thức vào `KIEN_THUC` trong `may-chu/may-chu.gs`.
- Bài tập số liệu riêng được sinh bằng code (cùng hạt giống ra cùng đề, đáp án chắc chắn đúng), không nhờ AI sinh.
- Kí hiệu góc tới hạn ở A2: kiểm lại SGK viết i_th hay cách khác trước khi đưa lên giao diện.
- Chạy kiểm thử trước khi gửi duyệt: `node kiem-thu/kiem-thu.js` và `node kiem-thu/giao-dien.js [thư mục ảnh]`.
