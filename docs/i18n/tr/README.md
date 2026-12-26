[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Masa Oyunu Kulübü

DeepSeek Harness (DSH) için açık kaynaklı masa oyunu çalışma eklentisi: Satranç, Xiangqi (Çin satrancı) ve Gomoku. Board Club kenar çubuğunu açıp yapılandırılmış DSH modeline karşı oynayın, geri alın, yeniden başlatın ve oyun incelemesi isteyin.

## Ana Özellikler

- Yerel kural motoru her hamleyi ve bitiş durumunu doğrular; AI yalnızca geçerli hamleler arasından seçer ve doğruluğun kaynağı değildir
- Etkin sağlayıcı/model kataloğunu okur, düşük reasoning effort tercih eder ve çağrı başına 90 s sınırı uygular; kısa hata nedeni gösterir
- İki taraftan oynama, geri alma, yeniden başlatma, hamle notasyonu tutma, oyun inceleme ve tarayıcıda yerel olarak en fazla 20 oyun kaydetme
- CC0 Lichess Masters Opening Explorer'dan satranç açılış referansı; 1 s zaman aşımı, önbellek ve sessiz geri dönüş ile
- Tahta üzerinde fare tekerleği sayfayı normal kaydırır; yalnızca Ctrl/⌘+tekerlek yakınlaştırır (%75–%150). Xiangqi ahşap tahta ve gömülü kırmızı/siyah taşlar kullanır

## Hızlı Başlangıç

npm üzerinden kurun:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kaynaktan geliştirme:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroller: `pnpm typecheck && pnpm test`.

## Sistem Gereksinimleri

Yapılandırılmış modelle DeepSeek Harness masaüstü; geliştirme için Node.js ve pnpm.

## Notlar

- AI yalnızca geçerli hamle seçimi ve öğretici açıklama için kullanılır; istemci oynamadan önce yerel geçerli hamle listesiyle eşleştirir.
- Kayıtlı oyunlarda yalnızca oyun türü, hamleler, taraf, sonuç ve zaman damgası bulunur — anahtar veya tahta görüntüsü yoktur.

## Lisans ve Katkılar

GPL-3.0-or-later. Kural motorları: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); bkz. THIRD-PARTY-NOTICES.md.

---

Tüm ayrıntılar, ekran görüntüleri ve teknik notlar için bkz. [Tam Çince Belgeler](../../../README.md)

