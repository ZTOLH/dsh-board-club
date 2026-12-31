[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# ສະໂມສອນ DSH Board

ເປັນໂປແກຼມປະຕິບັດເກມກະດານທີ່ມີແຫຼ່ງເປີດ ສໍາ ລັບ DeepSeek Harness (DSH) ທີ່ກວມເອົາ Chess, Xiangqi (ຫວຍຈີນ) ແລະ Gomoku. ເປີດແຖບຂ້າງຂອງຄະນະສະໂມສອນເພື່ອຫຼີ້ນກັບຮູບແບບ DSH ທີ່ຕັ້ງຄ່າ, ຍົກເລີກ, ເລີ່ມຕົ້ນ ໃຫມ່ ແລະຮ້ອງຂໍການທົບທວນເກມ.

## ຄຸນລັກສະນະ

- ເຄື່ອງຈັກກົດລະບຽບທ້ອງຖິ່ນຮັບຮອງເອົາທຸກໆການເຄື່ອນໄຫວແລະສະຖານະພາບສຸດທ້າຍ; AI ພຽງແຕ່ເລືອກຈາກການເຄື່ອນຍ້າຍທີ່ຖືກຕ້ອງແລະບໍ່ເຄີຍເປັນແຫຼ່ງຂອງຄວາມຈິງ
- ອ່ານບັນທຶກຜູ້ໃຫ້ບໍລິການ / ຕົວແບບທີ່ມີການເຄື່ອນໄຫວ, ມັກຄວາມພະຍາຍາມໃນການໂຕ້ຖຽງທີ່ຕໍ່າແລະ ນໍາ ໃຊ້ຂອບເຂດ ຈໍາ ກັດ 90 ວິນາທີຕໍ່ໂທ; ສະແດງເຫດຜົນຂອງການລົ້ມເຫຼວຢ່າງຫຍໍ້
- ຫຼິ້ນເປັນຝ່າຍໃດກໍ່ຕາມ, ລົບລ້າງ, ເລີ່ມຕົ້ນຄືນ ໃຫມ່, ຮັກສາການຍ້າຍ notation, ທົບທວນເກມແລະເກັບຮັກສາເຖິງ 20 ເກມໃນທ້ອງຖິ່ນໃນ browser
- ຂໍ້ມູນການເປີດ Chess ຈາກ CC0 Lichess Masters Opening Explorer ດ້ວຍ 1 s timeout, caching ແລະ silent fallback
- ລໍ້ຫນູເລື່ອນ ຫນ້າ ປົກກະຕິໃນກະດານ; ພຽງແຕ່ Ctrl / ⁇ + ລໍ້ຂະຫຍາຍ (75% ⁇ 150%). Xiangqi ໃຊ້ກະດານໄມ້ແລະໃສ່ສີດໍາ / ສີແດງ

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
ການກວດສອບ: `pnpm typecheck && pnpm test`.

## ຄວາມຕ້ອງການ

DeepSeek Harness desktop ກັບຮູບແບບທີ່ຕັ້ງຄ່າ; Node.js ແລະ pnpm ສໍາລັບການພັດທະນາ.

## ບັນທຶກ

- AI ຖືກໃຊ້ພຽງແຕ່ເພື່ອເລືອກການເຄື່ອນໄຫວທີ່ຖືກຕ້ອງແລະຜະລິດ ຄໍາ ອະທິບາຍໃນການສອນ; ລູກຄ້າກົງກັບລາຍຊື່ການເຄື່ອນຍ້າຍທີ່ຖືກຕ້ອງໃນທ້ອງຖິ່ນກ່ອນທີ່ຈະຫຼີ້ນ.
- ເກມທີ່ຖືກເກັບຮັກສາໄວ້ແມ່ນເກັບຮັກສາປະເພດເກມ, ການເຄື່ອນຍ້າຍ, ດ້ານ, ຜົນໄດ້ຮັບແລະເຄື່ອງ ຫມາຍ ເວລາ ⁇ ບໍ່ມີປຸ່ມຫລືການຖ່າຍພາບກະດານ.

## ໃບອະນຸຍາດ & ກູ້ຢືມ

GPL-3.0-or-later. ເຄື່ອງຈັກກົດລະບຽບ: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); ເບິ່ງ THIRD-PARTY-NOTICES.md.

---

ສໍາລັບລາຍລະອຽດເພີ່ມເຕີມ, ຮູບພາບຈໍແລະເອກະສານທີ່ເຕັມໄປດ້ວຍ, ເບິ່ງ [README ຈີນທີ່ງ່າຍດາຍເຕັມ](../../../README.md)

