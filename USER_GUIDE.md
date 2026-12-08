# TASKFLOW Kullanım Kılavuzu

## 1. Proje Hakkında

TASKFLOW, ekiplerin görev oluşturmasını, görevleri çalışanlara atamasını ve görev durumlarını takip etmesini sağlayan bir REST API projesidir.

Bu kılavuz, TASKFLOW API'nin kurulumu ve temel kullanım adımlarını açıklar.

## 2. Gereksinimler

Projeyi çalıştırmak için aşağıdaki araçlar gereklidir:

- Node.js
- npm
- Visual Studio Code
- Postman

## 3. Projeyi Kurma ve Çalıştırma

### Adım 1: Proje Klasörünü Açma

TASKFLOW proje klasörü Visual Studio Code ile açılır.

### Adım 2: Terminali Açma

Visual Studio Code içerisinden Terminal menüsüne girilir ve New Terminal seçilir.

### Adım 3: Bağımlılıkları Yükleme

Terminale aşağıdaki komut yazılır:

```bash
npm install
```

### Adım 4: Sunucuyu Başlatma

Terminale aşağıdaki komut yazılır:

```bash
node server.js
```

Sunucu başarıyla başlatıldığında API `http://localhost:3000` adresinde çalışır.

## 4. Postman ile API Kullanımı

TASKFLOW API, Postman kullanılarak test edilebilir.

### Adım 1: Postman'i Açma

Postman uygulaması açılır ve yeni bir HTTP isteği oluşturulur.

### Adım 2: API Adresini Girme

İstek adresi olarak aşağıdaki temel adres kullanılır:

`http://localhost:3000/api/tasks`

### Adım 3: HTTP Metodunu Seçme

Yapılacak işleme göre uygun HTTP metodu seçilir:

- **GET:** Görevleri listeleme
- **POST:** Yeni görev ekleme
- **PUT:** Mevcut görevi güncelleme
- **DELETE:** Görev silme

### Adım 4: İsteği Gönderme

Gerekli adres ve bilgiler girildikten sonra Send butonuna basılır.

API'nin döndürdüğü yanıt Postman ekranında görüntülenir.

## 5. Gelişmiş API Özellikleri

TASKFLOW API, temel görev işlemlerinin yanında gelişmiş listeleme ve raporlama özellikleri de sunar.

### 5.1 Duruma Göre Filtreleme

Belirli bir durumdaki görevleri listelemek için:

`GET http://localhost:3000/api/tasks?status=completed`

### 5.2 Önceliğe Göre Filtreleme

Yüksek öncelikli görevleri listelemek için:

`GET http://localhost:3000/api/tasks?priority=high`

### 5.3 Görev Arama

Görev başlığı veya açıklamasında kelime aramak için:

`GET http://localhost:3000/api/tasks/search?keyword=TASKFLOW`

### 5.4 Görevliye Göre Listeleme

Belirli bir çalışana atanmış görevleri görmek için:

`GET http://localhost:3000/api/tasks/assignee/Ahmet`

### 5.5 Sayfalama

Görevleri sayfa ve kayıt sayısına göre listelemek için:

`GET http://localhost:3000/api/tasks?page=1&limit=10`

### 5.6 Sıralama

Görevleri ID sırasına göre eskiden yeniye listelemek için:

`GET http://localhost:3000/api/tasks?sort=createdAt`

### 5.7 Görev Özeti Raporu

Toplam, tamamlanan ve bekleyen görev sayılarını görmek için:

`GET http://localhost:3000/api/tasks/reports/summary`