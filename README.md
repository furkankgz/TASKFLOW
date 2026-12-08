# TASKFLOW

## Proje Hakkında

TASKFLOW, ekiplerin görev oluşturmasını, görevleri çalışanlara atamasını ve görev durumlarını takip etmesini sağlayan Node.js ve Express.js tabanlı bir REST API projesidir.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- JSON

## Kurulum

Projeyi bilgisayarınıza indirdikten sonra terminali açın ve proje klasörüne gidin.

Bağımlılıkları yüklemek için:

```bash
npm install
```

## Projeyi Çalıştırma

Sunucuyu başlatmak için:

```bash
node server.js
```

Sunucu `http://localhost:3000` adresinde çalışır.

## API Ana Adresi

```text
http://localhost:3000/api/tasks
```

## API Endpoint'leri

### 1. Görevleri Listeleme

`GET /api/tasks`

Sistemdeki görevleri listeler.

![Görevleri Listeleme](postman_Screenshots/01-gorevleri-listeleme.png)

### 2. Görev Detayını Görüntüleme

`GET /api/tasks/:id`

Belirtilen ID değerine sahip görevin detaylarını getirir.

![Görev Detayı](postman_Screenshots/02-gorev-detay.png)

### 3. Yeni Görev Ekleme

`POST /api/tasks`

Sisteme yeni bir görev ekler.

![Görev Oluşturma](postman_Screenshots/03-gorev-olusturma.png)

### 4. Görev Güncelleme

`PUT /api/tasks/:id`

Belirtilen görevin bilgilerini günceller.

![Görev Güncelleme](postman_Screenshots/04-gorev-guncelleme.png)

### 5. Görev Silme

`DELETE /api/tasks/:id`

Belirtilen görevi sistemden siler.

![Görev Silme](postman_Screenshots/05-gorev-silme.png)

### 6. Görev Arama

`GET /api/tasks/search?keyword=Postman`

Başlık veya açıklama içerisinde belirtilen kelimeyi arar.

![Görev Arama](postman_Screenshots/11-gorev-arama.png)

### 7. Görevliye Göre Listeleme

`GET /api/tasks/assignee/:name`

Belirtilen çalışana atanmış görevleri listeler.

![Çalışana Göre Görevler](postman_Screenshots/12-calisana-gore-gorevler.png)

### 8. Görev Özeti Raporu

`GET /api/tasks/reports/summary`

Toplam, tamamlanan ve bekleyen görev sayılarını gösterir.

![Görev Raporu](postman_Screenshots/08-gorev-raporu.png)

## Gelişmiş Özellikler

### Duruma Göre Filtreleme

Görevleri durumlarına göre filtreler.

Örnek: `/api/tasks?status=pending`

![Durum Filtresi](postman_Screenshots/09-durum-filtresi.png)

### Önceliğe Göre Filtreleme

Görevleri öncelik seviyelerine göre filtreler.

Örnek: `/api/tasks?priority=high`

![Öncelik Filtresi](postman_Screenshots/10-oncelik-filtresi.png)

### Sayfalama

Görevleri belirlenen sayfa ve kayıt sayısına göre listeler.

Örnek: `/api/tasks?page=1&limit=1`

![Sayfalama](postman_Screenshots/13-sayfalama.png)

### Görevleri Sıralama

Görevleri ID değerlerine göre eskiden yeniye doğru sıralar.

Örnek: `/api/tasks?sort=createdAt`

![Görev Sıralama](postman_Screenshots/14-gorev-siralama.png)

### Veri Doğrulama (Validation)

Eksik veya geçersiz görev verileri gönderildiğinde API, `400 Bad Request` yanıtı döndürür.

Eksik alan kontrolü:

![Eksik Alan Validation](postman_Screenshots/06-validation-hatasi.png)

Geçersiz öncelik kontrolü:

![Geçersiz Öncelik Validation](postman_Screenshots/07-gecersiz-oncelik.png)

### HTTP İsteklerini Loglama

Logger middleware, API isteklerinin HTTP metodunu, endpoint bilgisini ve zaman damgasını konsola kaydeder.

![HTTP İsteklerini Loglama](postman_Screenshots/15-loglama.png)
