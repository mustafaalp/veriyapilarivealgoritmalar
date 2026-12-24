# İnteraktif Ders Notları

Statik HTML, CSS ve Vanilla JavaScript projesi. Kurulum gerekmez. `index.html` dosyasını açın.

## Yeni ders ekleme
1. `courses/<ders>/<konu>/` klasörü oluşturun.
2. `templates/lesson.html` dosyasını `index.html` olarak ve `templates/lesson.js` dosyasını yeni klasöre kopyalayın.
3. HTML içeriğini ve ders özelindeki JavaScript kodunu düzenleyin. Her bölüm için benzersiz `id` ve `h2` kullanın; navigasyon otomatik oluşur.
4. `assets/js/catalog.js` içindeki `courses` dizisine dersin başlık, açıklama ve göreli URL bilgisini ekleyin.
5. Ağaç bileşenleri gerekiyorsa mevcut ağaç dersindeki script bağlantılarını örnek alın.

## Ortak bileşenler
- main.css: tema, responsive tasarım, tablolar, kod blokları.
- site.js: navigasyon ve kalıcı tema.
- tree-algorithms.js: BST, traversal, B-Tree (5. derece).
- tree-renderer.js: SVG çizimleri ve sayı etiketleri.
- controls.js: adım kontrolleri.
- lesson.js: yalnızca ilgili dersin uygulamaları.

Klasör derinliği değişirse göreli bağlantıları güncelleyin. Klasik script kullanıldığı için file:// üzerinden de çalışır; fetch ve ES module zorunluluğu yoktur.

## Yayınlama
GitHub Pages: repository köküne dosyaları yükleyin, Settings > Pages > Deploy from a branch > main / root. GitLab Pages için dahil edilen CI yapılandırması kullanılabilir.
