[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Câu lạc bộ cờ bàn

Plugin luyện tập cờ bàn mã nguồn mở cho DeepSeek Harness (DSH): Cờ vua, Tượng cờ Trung Quốc (Xiangqi) và Cờ caro (Gomoku). Mở thanh bên Board Club để đấu với mô hình DSH đã cấu hình, đi lại, chơi lại và yêu cầu phân tích ván cờ.

## Tính năng chính

- Bộ luật cục bộ kiểm tra từng nước đi và trạng thái kết thúc; AI chỉ chọn trong nước hợp lệ và không phải nguồn chân lý
- Đọc danh mục nhà cung cấp/mô hình đang dùng, ưu tiên reasoning effort thấp và giới hạn 90 s mỗi lệnh gọi; hiển thị lý do lỗi ngắn gọn
- Chơi cả hai phe, đi lại, chơi lại, giữ biên bản nước đi, phân tích ván và lưu tối đa 20 ván cục bộ trong trình duyệt
- Tham khảo khai cuộc cờ vua từ CC0 Lichess Masters Opening Explorer với thời gian chờ 1 s, bộ nhớ đệm và dự phòng im lặng
- Con lăn chuột trên bàn cờ cuộn trang bình thường; chỉ Ctrl/⌘+con lăn để phóng to (75%–150%). Xiangqi dùng bàn gỗ và quân cờ đỏ/đen đính kèm

## Bắt đầu nhanh

Cài từ npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Phát triển từ mã nguồn:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kiểm tra: `pnpm typecheck && pnpm test`.

## Yêu cầu hệ thống

DeepSeek Harness máy tính để bàn với mô hình đã cấu hình; Node.js và pnpm để phát triển.

## Lưu ý

- AI chỉ dùng để chọn nước hợp lệ và giải thích mang tính học tập; ứng dụng đối chiếu với danh sách nước hợp lệ cục bộ trước khi đi.
- Ván đã lưu chỉ chứa loại trò chơi, nước đi, phe, kết quả và dấu thời gian — không có khóa hay ảnh chụp bàn cờ.

## Giấy phép & Ghi công

GPL-3.0-or-later. Bộ luật: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); xem THIRD-PARTY-NOTICES.md.

---

Để xem chi tiết, ảnh chụp màn hình và ghi chú kỹ thuật, hãy xem [Tài liệu đầy đủ bằng tiếng Trung](../../../README.md)

