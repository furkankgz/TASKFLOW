# TASKFLOW API Dokümantasyonu

## 1. Proje Hakkında

TASKFLOW, ekiplerin görevlerini oluşturmasını,
çalışanlara atamasını ve görev durumlarını takip
etmesini sağlayan bir REST API projesidir.

## 2. Teknolojiler

- Node.js
- Express.js
- JSON
- Postman

## 3. API Endpoint'leri

## 3.1 Görevleri Listeleme
- **Method:** GET
- **URL:** `/api/tasks`
- **Açıklama:** Sistemde kayıtlı görevleri listeler.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks`

**Response Örneği:**

```json
{
    "totalTasks": 2,
    "currentPage": 1,
    "totalPages": 1,
    "tasks": [
        {
            "id": 1,
            "title": "İlk TASKFLOW görevim",
            "description": "Örnek görev açıklaması",
            "priority": "high",
            "assignee": "Ahmet",
            "status": "pending"
        }
    ]
}
```

### 3.2 Görev Detayı Görüntüleme

- **Method:** GET
- **URL:** `/api/tasks/:id`
- **Açıklama:** Belirtilen ID'ye sahip görevin detaylarını getirir.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks/1`

**Response Örneği:**

```json
{
    "id": 1,
    "title": "İlk TASKFLOW görevim",
    "description": "Örnek görev açıklaması",
    "priority": "high",
    "assignee": "Ahmet",
    "status": "pending"
}
```
### 3.3 Görev Ekleme

- **Method:** POST
- **URL:** `/api/tasks`
- **Açıklama:** Sisteme yeni bir görev ekler.

**Kullanım Örneği:**

`POST http://localhost:3000/api/tasks`

**Request (Gönderilen Veri):**

```json
{
    "title": "Yeni görev",
    "description": "API dokümantasyonu hazırlanacak.",
    "priority": "high",
    "assignee": "Ahmet"
}
```

**Response (Dönen Veri):**

```json
{
    "id": 3,
    "title": "Yeni görev",
    "description": "API dokümantasyonu hazırlanacak.",
    "priority": "high",
    "assignee": "Ahmet",
    "status": "pending"
}
```

### 3.4 Görev Güncelleme

- **Method:** PUT
- **URL:** `/api/tasks/:id`
- **Açıklama:** Belirtilen ID'ye sahip görevin bilgilerini günceller.

**Kullanım Örneği:**

`PUT http://localhost:3000/api/tasks/1`

**Request (Gönderilen Veri):**

```json
{
    "title": "Güncellenmiş görev",
    "description": "Görev açıklaması güncellendi.",
    "priority": "medium",
    "assignee": "Mehmet",
    "status": "in-progress"
}
```

**Response (Dönen Veri):**

```json
{
    "id": 1,
    "title": "Güncellenmiş görev",
    "description": "Görev açıklaması güncellendi.",
    "priority": "medium",
    "assignee": "Mehmet",
    "status": "in-progress"
}
```

### 3.5 Görev Silme

- **Method:** DELETE
- **URL:** `/api/tasks/:id`
- **Açıklama:** Belirtilen ID'ye sahip görevi sistemden siler.

**Kullanım Örneği:**

`DELETE http://localhost:3000/api/tasks/1`

**Response Örneği:**

```json
{
    "message": "Görev başarıyla silindi."
}
```

## 4. Gelişmiş API Endpoint'leri

### 4.1 Duruma Göre Görev Filtreleme

- **Method:** GET
- **URL:** `/api/tasks?status=completed`
- **Açıklama:** Görevleri durumlarına göre filtreler.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks?status=completed`

**Response Örneği:**

```json
{
    "totalTasks": 1,
    "currentPage": 1,
    "totalPages": 1,
    "tasks": [
        {
            "id": 1,
            "title": "Tamamlanan görev",
            "description": "Örnek görev açıklaması",
            "priority": "high",
            "assignee": "Ahmet",
            "status": "completed"
        }
    ]
}
```

### 4.2 Önceliğe Göre Görev Filtreleme

- **Method:** GET
- **URL:** `/api/tasks?priority=high`
- **Açıklama:** Görevleri öncelik seviyelerine göre filtreler.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks?priority=high`

**Response Örneği:**

```json
{
    "totalTasks": 1,
    "currentPage": 1,
    "totalPages": 1,
    "tasks": [
        {
            "id": 1,
            "title": "Öncelikli görev",
            "description": "Örnek görev açıklaması",
            "priority": "high",
            "assignee": "Ahmet",
            "status": "pending"
        }
    ]
}
```

### 4.3 Görev Arama

- **Method:** GET
- **URL:** `/api/tasks/search?keyword=TASKFLOW`
- **Açıklama:** Görev başlığı ve açıklaması içerisinde anahtar kelimeye göre arama yapar.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks/search?keyword=TASKFLOW`

**Response Örneği:**

```json
{
    "id": 1,
    "title": "İlk TASKFLOW görevim",
    "description": "Örnek görev açıklaması",
    "priority": "high",
    "assignee": "Ahmet",
    "status": "pending"
}
```

### 4.4 Görevliye Göre Görev Listeleme

- **Method:** GET
- **URL:** `/api/tasks/assignee/:name`
- **Açıklama:** Belirtilen görevliye atanmış görevleri listeler.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks/assignee/Ahmet`

**Response Örneği:**

```json
[
    {
        "id": 1,
        "title": "İlk TASKFLOW görevim",
        "description": "Örnek görev açıklaması",
        "priority": "high",
        "assignee": "Ahmet",
        "status": "pending"
    }
]
```

### 4.5 Görevleri Sayfalama

- **Method:** GET
- **URL:** `/api/tasks?page=1&limit=1`
- **Açıklama:** Görevleri belirlenen sayfa ve kayıt sayısına göre listeler.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks?page=1&limit=1`

**Response Örneği:**

```json
{
    "totalTasks": 2,
    "currentPage": 1,
    "totalPages": 2,
    "tasks": [
        {
            "id": 1,
            "title": "İlk TASKFLOW görevim",
            "description": "Örnek görev açıklaması",
            "priority": "high",
            "assignee": "Ahmet",
            "status": "pending"
        }
    ]
}
```

### 4.6 Görevleri Sıralama

- **Method:** GET
- **URL:** `/api/tasks?sort=createdAt`
- **Açıklama:** Görevleri oluşturulma sırasına göre eskiden yeniye sıralar. Bu projede sıralama, görev ID değerleri kullanılarak yapılır.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks?sort=createdAt`

**Response Örneği:**

```json
{
    "totalTasks": 2,
    "currentPage": 1,
    "totalPages": 1,
    "tasks": [
        {
            "id": 1,
            "title": "İlk TASKFLOW görevim",
            "description": "Örnek görev açıklaması",
            "priority": "high",
            "assignee": "Ahmet",
            "status": "pending"
        }
    ]
}
```

## 5. Raporlama Endpoint'i

### 5.1 Görev Özeti Raporu

- **Method:** GET
- **URL:** `/api/tasks/reports/summary`
- **Açıklama:** Sistemdeki toplam görev sayısını, tamamlanan görev sayısını ve bekleyen görev sayısını gösterir.

**Kullanım Örneği:**

`GET http://localhost:3000/api/tasks/reports/summary`

**Response Örneği:**

```json
{
    "totalTasks": 2,
    "completedTasks": 0,
    "pendingTasks": 2
}
```