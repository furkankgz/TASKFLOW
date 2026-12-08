# TASKFLOW Test Dokümantasyonu

## 1. Test Ortamı

- **Proje:** TASKFLOW
- **Test Aracı:** Postman
- **Sunucu Adresi:** http://localhost:3000
- **API Ana Yolu:** /api/tasks

## 2. Test Senaryoları

### 2.1 Görevleri Listeleme

- **Test Amacı:** Sistemdeki görevlerin listelenmesini kontrol etmek.
- **HTTP Method:** GET
- **Endpoint:** `/api/tasks`
- **Beklenen Sonuç:** API, görev listesini başarılı şekilde döndürmelidir.
- **Beklenen HTTP Durum Kodu:** 200 OK

### 2.2 Görev Ekleme

- **Test Amacı:** Sisteme yeni bir görev eklenebildiğini kontrol etmek.
- **HTTP Method:** POST
- **Endpoint:** `/api/tasks`
- **Gönderilecek JSON Verisi:**

```json
{
    "title": "Test görevi",
    "description": "Postman ile eklenen test görevi",
    "priority": "high",
    "assignee": "Ahmet"
}
```

- **Beklenen Sonuç:** Yeni görev oluşturulmalı ve görev bilgileri cevap olarak dönmelidir.
- **Beklenen HTTP Durum Kodu:** 201 Created

### 2.3 Görev Detayını Görüntüleme

- **Test Amacı:** Belirli bir görevin ID numarasıyla görüntülenebildiğini kontrol etmek.
- **HTTP Method:** GET
- **Endpoint:** `/api/tasks/1`
- **Beklenen Sonuç:** ID değeri 1 olan görevin bilgileri döndürülmelidir.
- **Beklenen HTTP Durum Kodu:** 200 OK

### 2.4 Görev Güncelleme

- **Test Amacı:** Mevcut bir görevin bilgilerinin güncellenebildiğini kontrol etmek.
- **HTTP Method:** PUT
- **Endpoint:** `/api/tasks/1`
- **Gönderilecek JSON Verisi:**

```json
{
    "title": "Güncellenmiş görev",
    "description": "Görev açıklaması güncellendi",
    "priority": "medium",
    "assignee": "Ahmet"
}
```

- **Beklenen Sonuç:** Görevin bilgileri gönderilen yeni verilerle güncellenmelidir.
- **Beklenen HTTP Durum Kodu:** 200 OK

### 2.5 Görev Silme

- **Test Amacı:** Bir görevin ID numarası kullanılarak silinebildiğini kontrol etmek.
- **HTTP Method:** DELETE
- **Endpoint:** `/api/tasks/1`
- **Beklenen Sonuç:** Görev sistemden silinmeli ve başarılı silme mesajı döndürülmelidir.
- **Beklenen HTTP Durum Kodu:** 200 OK

### 2.6 Eksik veya Geçersiz Veri Kontrolü

- **Test Amacı:** Zorunlu alanlar eksik olduğunda veya geçersiz öncelik değeri gönderildiğinde API'nin hata döndürdüğünü kontrol etmek.
- **HTTP Method:** POST
- **Endpoint:** `/api/tasks`

**Test 1 – Eksik Alan:**

```json
{
    "title": "Test görevi",
    "priority": "high",
    "assignee": "Ahmet"
}
```

**Test 2 – Geçersiz Öncelik:**

```json
{
    "title": "Test görevi",
    "description": "Test açıklaması",
    "priority": "urgent",
    "assignee": "Ahmet"
}
```

- **Beklenen Sonuç:** API açıklayıcı bir hata mesajı döndürmeli ve görevi oluşturmamalıdır.
- **Beklenen HTTP Durum Kodu:** 400 Bad Request