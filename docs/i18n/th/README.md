[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — ชมรมเกมกระดาน

ปลั๊กอินฝึกเกมกระดานแบบ open-source สำหรับ DeepSeek Harness (DSH): หมากรุกสากล หมากรุกจีน (Xiangqi) และโอเมอร์ (Gomoku) เปิดแถบด้านข้าง Board Club เพื่อเล่นกับโมเดล DSH ที่ตั้งค่าไว้ เลิกเดิน เริ่มใหม่ และขอวิเคราะห์เกม

## ฟีเจอร์หลัก

- เอนจินกฎในเครื่องตรวจสอบทุกตาและสถานะจบ AI เลือกเฉพาะตาที่ถูกกฎ และไม่ใช่แหล่งความจริง
- อ่านรายการผู้ให้บริการ/โมเดลที่ใช้งานอยู่ เลือก reasoning effort ต่ำกว่าและจำกัด 90 s ต่อการเรียก แสดงเหตุผลล้มเหลวสั้น ๆ
- เล่นได้ทั้งสองฝ่าย เลิกเดิน เริ่มใหม่ เก็บบันทึกตา วิเคราะห์เกม และบันทึกได้สูงสุด 20 เกมในเบราว์เซอร์
- อ้างอิงเปิดเกมหมากรุกจาก CC0 Lichess Masters Opening Explorer พร้อม timeout 1 s แคช และ fallback แบบเงียบ
- ล้อเมาส์บนกระดานเลื่อนหน้าเว็บตามปกติ มีเพียง Ctrl/⌘+ล้อที่ซูม (75%–150%) Xiangqi ใช้กระดานไม้และหมากแดง/ดำแบบฝัง

## เริ่มต้นอย่างรวดเร็ว

ติดตั้งจาก npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
พัฒนาจากซอร์ส:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
ตรวจสอบ: `pnpm typecheck && pnpm test`.

## ความต้องการของระบบ

DeepSeek Harness เดสก์ท็อปที่มีโมเดลตั้งค่าไว้; Node.js และ pnpm สำหรับพัฒนา

## ข้อควรระวัง

- AI ใช้เฉพาะเลือกตาที่ถูกกฎและให้คำอธิบายเพื่อการเรียนรู้ ไคลเอนต์จะเทียบกับรายการตาที่ถูกกฎในเครื่องก่อนเดิน
- เกมที่บันทึกมีเพียงชนิดเกม ตา ฝ่าย ผลลัพธ์ และเวลา — ไม่มีคีย์หรือภาพกระดาน

## ใบอนุญาตและเครดิต

GPL-3.0-or-later. เอนจินกฎ: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); ดู THIRD-PARTY-NOTICES.md.

---

ดูรายละเอียด ภาพหน้าจอ และหมายเหตุทางเทคนิคได้ที่ [เอกสารภาษาจีนฉบับเต็ม](../../../README.md)

