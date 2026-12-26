[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · **ไทย** · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

ดูรายละเอียด ภาพหน้าจอ และหมายเหตุทางเทคนิคได้ที่ [เอกสารภาษาจีนฉบับเต็ม](README.md)

