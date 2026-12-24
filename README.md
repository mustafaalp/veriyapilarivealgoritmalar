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

## v2.0.0
Sekiz yeni veri yapısı dersi eklendi. Ortak simülatör: assets/js/structure-labs.js. Yeni dersler standart müfredata göre hazırlanmıştır.

## Stack güncellemesi
Stack.pdf (38 sayfa) temel alınarak Stack modülü genişletildi. Ders özelinde lesson.js kullanılır.

## v4.0.0
Diziler ve Matrisler ile Kuyruk dersleri kaynak PDF notlarına göre yenilendi. Derslere özel lesson.js ve lesson.css kullanılır. Geçmiş adımları görüntülemek mevcut durumu geri almaz; yeni işlemler son durumdan devam eder.

## v5.0.0
Çizgeler dersi Hafta 13_1 PDF kaynağına göre genişletildi. Düzenlenebilir çizge, BFS/DFS ve matris/liste animasyonları, geri adım ve hız kontrolü eklendi.

## v6.0.0
YMT219 (844 PDF sayfası) seçili örnekleri: dokuz mevcut derse ek animasyon ve bir sıralama modülü. Mevcut simülatörler korunmuştur. Kaynak sayfaları derslerde belirtilmiştir. Deque ve Dijkstra örnekleri uyarlanmıştır. Tüm PDF konularının eksiksiz aktarımı değildir.

## v7.0.0
Hafta 4.pdf s. 3–19 temelinde Pointer ve Dinamik Bellek dersi eklendi. Beş animasyon, C örnekleri ve sınav alıştırmaları. Adresler temsili; recursion bölümü bu sürümün kapsamı dışında.

## v8.0.0
Algoritmalar kategorisi eklendi; sorting ve pointers taşındı. Sıralama Arama.pdf s. 2–27 temelinde yedi ayrı simülatör ve C örnekleri eklendi. Önceki sıralama laboratuvarı korundu. Quick Sort orta pivotlu Lomuto uyarlamasıdır.

## v9.0.0
Stack dersine infixToPostfixExamples.pdf (s. 3–72) üç örneği ve özel ifade destekli animasyon eklendi.

## v10.0.0
Algoritmalar kategorisine Algoritma Analizi ve Asimptotik Notasyonlar eklendi. Kaynak: Hafta 5 - Notasyonlar.pdf (50 sayfa). Yedi adım simülatörü ve büyüme grafiği, çevrimdışı JavaScript. Kaynaktaki matematiksel tutarsızlıklar ders içinde açıklanmıştır.
