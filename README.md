# Tansiyon

iPhone ana ekranına eklenebilen, çevrimdışı çalışan tansiyon ve nabız günlüğü. Tek sayfa, dış bağlantısı yok.

- **Veriler** yalnızca cihazda (`localStorage`, anahtar `tansiyon.v1`) durur. Bu depoda sağlık verisi yoktur; dışa aktarılan dosyaları buraya koymayın.
- **Kayıt biçimi:** `{id, t, s, d, p, pos, side, loc, arr, ign, note, u}`. `t` yerel saat, `u` son değişiklik (ms).
- **Aktarım dosyası:** `{uygulama: "tansiyon", surum: 1, tarih, olcumler: [...], silinen: {id: ms}}`. Alıcı taraf `id` ile eşleştirir, böylece aynı ölçüm iki kez eklenmez.
- Dosyalar değişince `sw.js` içindeki `CACHE` adını artırın.
