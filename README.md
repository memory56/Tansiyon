# Tansiyon

iPhone ana ekranına eklenebilen, çevrimdışı çalışan tansiyon ve nabız günlüğü. Tansiyon aletinin ekranını kamerayla okur.

- **Kamera okuması:** çekilen fotoğraf küçültülüp kullanıcının kendi Claude API anahtarıyla `api.anthropic.com` adresine gider. Anahtar yalnızca cihazda durur (`tansiyon.anahtar`); depoya veya koda anahtar yazmayın.

- **Eşitleme (isteğe bağlı):** ölçümler cihazda AES-GCM ile şifrelenip Firebase'e (`tansiyonEsit/<oda>/telefon`) yazılır, `tablet` kutusundan okunur; aynı `id`'de son değişen (`u`) geçerlidir. Kod yalnızca cihazda durur; depoya yazmayın.
- **Veriler** eşitleme kapalıyken yalnızca cihazda (`localStorage`, anahtar `tansiyon.v1`) durur. Bu depoda sağlık verisi yoktur; dışa aktarılan dosyaları buraya koymayın.
- **Kayıt biçimi:** `{id, t, s, d, p, pos, side, loc, arr, ign, note, u}`. `t` yerel saat, `u` son değişiklik (ms).
- **Aktarım dosyası:** `{uygulama: "tansiyon", surum: 1, tarih, olcumler: [...], silinen: {id: ms}}`. Alıcı taraf `id` ile eşleştirir, böylece aynı ölçüm iki kez eklenmez.
- Dosyalar değişince `sw.js` içindeki `CACHE` adını artırın.
