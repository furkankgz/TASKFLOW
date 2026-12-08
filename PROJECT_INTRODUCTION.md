# TASKFLOW Proje Tanıtım Dokümanı

## 1. Projenin Amacı

TASKFLOW, bir yazılım şirketindeki ekiplerin görevlerini ve çalışanların sorumluluklarını takip edebilmesi amacıyla geliştirilmiş bir REST API projesidir.

Projenin temel amacı, görevlerin oluşturulmasını, çalışanlara atanmasını ve görev durumlarının yönetilmesini sağlamaktır.

## 2. Proje Senaryosu

Bir yazılım şirketi, ekip içerisindeki görevleri ve çalışanların sorumluluklarını düzenli şekilde takip etmek istemektedir.

TASKFLOW bu ihtiyacı karşılamak için geliştirilmiştir.

## 3. Temel Sistem Özellikleri

TASKFLOW aşağıdaki temel özellikleri sunmaktadır:

- Yeni görev oluşturma
- Tüm görevleri listeleme
- Belirli bir görevin detaylarını görüntüleme
- Mevcut görevleri güncelleme
- Görevleri silme
- Görevleri çalışanlara atama
- Görev durumlarını takip etme
- Görev önceliklerini belirleme

## 4. Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- JSON

## 5. Proje Yapısı

Proje, kodların düzenli ve yönetilebilir olması için farklı klasörlere ayrılmıştır:

- `controllers`: Görev işlemlerini yönetir.
- `routes`: API endpoint'lerini tanımlar.
- `middleware`: Logger ve veri doğrulama işlemlerini yürütür.
- `utils`: Yardımcı fonksiyonları içerir.
- `server.js`: Sunucuyu başlatır.
- `tasks.json`: Görev verilerini saklar.