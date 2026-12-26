[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# ຄລັບຄະນະກໍາມະ DSH

Plugin ການປະຕິບັດເກມກະດານທີ່ມີແຫຼ່ງເປີດ ສໍາ ລັບ DeepSeek Harness (DSH) ທີ່ກວມເອົາ Chess, Xiangqi (Chess ຈີນ) ແລະ Gomoku. ເປີດແຖບຂ້າງຂອງສະໂມສອນກະດານເພື່ອຫຼີ້ນກັບຮູບແບບ DSH ທີ່ຖືກຕັ້ງຄ່າ, ຍົກເລີກ, restart ແລະຂໍການທົບທວນເກມ.

## ຄຸນລັກສະນະ

- ເຄື່ອງຈັກກົດລະບຽບທ້ອງຖິ່ນຢັ້ງຢືນການເຄື່ອນໄຫວແລະສະຖານະພາບສຸດທ້າຍ; AI ພຽງແຕ່ເລືອກຈາກການເຄື່ອນຍ້າຍທາງດ້ານກົດ ຫມາຍ ແລະບໍ່ເຄີຍເປັນແຫຼ່ງຄວາມຈິງ
- ອ່ານບັນຊີຜູ້ສະ ຫນອງ / ຮູບແບບທີ່ໃຊ້ງານ, ມັກໃຊ້ຄວາມພະຍາຍາມໃນການຄິດໄລ່ ຫນ້ອຍ ແລະ ນໍາ ໃຊ້ຂີດ ຈໍາ ກັດ 90 ຊິນຕໍ່ການໂທ; ສະແດງເຫດຜົນຂອງການລົ້ມເຫຼວຢ່າງສັ້ນໆ
- ຫຼິ້ນເປັນທັງສອງຝ່າຍ, ຍົກເລີກ, restart, ຮັກສາການເຄື່ອນຍ້າຍ ຫມາຍ, ກວດເບິ່ງເກມແລະເກັບຮັກສາເຖິງ 20 ເກມໃນພື້ນທີ່ໃນຕົວທ່ອງເວັບ
- ຂໍ້ມູນເປີດ Chess ຈາກ CC0 Lichess Masters Opening Explorer ດ້ວຍເວລາ 1 s, ການເກັບຮັກສາໄວ້ແລະການຫຼຸດລົງທີ່ງຽບສະຫງົບ
- ລົດເມ Mouse ລໍາລຽງ ຫນ້າ ທໍາ ມະດາເທິງກະດານ; ພຽງແຕ່ Ctrl / ⁇ + ລົດເມ zooms (75% ⁇ 150%). Xiangqi ໃຊ້ກະດານໄມ້ແລະຝັງສີແດງ / ດໍາ ສ່ວນ sprites

## ເລີ່ມຕົ້ນໄວ

ຕິດຕັ້ງຈາກ npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
ພັດທະນາຈາກແຫຼ່ງ:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
ກວດກາ: `pnpm typecheck && pnpm test`.

## ຄວາມຕ້ອງການ

DeepSeek Harness desktop ກັບຮູບແບບທີ່ຕັ້ງຄ່າ; Node.js ແລະ pnpm ສໍາ ລັບການພັດທະນາ.

## ບັນທຶກ

- AI ແມ່ນຖືກ ນໍາ ໃຊ້ພຽງແຕ່ເພື່ອເລືອກການເຄື່ອນໄຫວທາງກົດ ຫມາຍ ແລະຜະລິດ ຄໍາ ອະທິບາຍການສອນ; ລູກຄ້າເຂົ້າກັນກັບບັນຊີການເຄື່ອນຍ້າຍທາງກົດ ຫມາຍ ທ້ອງຖິ່ນກ່ອນທີ່ຈະຫຼີ້ນ.
- ເກມທີ່ຖືກເກັບໄວ້ເກັບຮັກສາພຽງແຕ່ປະເພດເກມ, ການເຄື່ອນໄຫວ, ຝ່າຍ, ຜົນແລະເວລາ stamp ບໍ່ມີປຸ່ມຫລັກຫລືດາວໂຫຼດ.

## ໃບອະນຸຍາດ & ກູ້ຢືມ

GPL-3.0 ຫຼືຫລ້າສຸດ. ເຄື່ອງຈັກກົດລະບຽບ: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-ຫຼືຫຼ້າສຸດ), @johnmorrisdotca/narabe (MIT); ເບິ່ງ THIRD-PARTY-NOTICES.md

---

ສໍາລັບລາຍລະອຽດເພີ່ມເຕີມ, ຮູບພາບຈໍແລະເອກະສານທີ່ເຕັມໄປດ້ວຍ, ເບິ່ງ [README ຈີນທີ່ງ່າຍດາຍເຕັມ](../../../README.md)

