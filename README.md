# 🚐 TransferVibe - Docker Learning Project

Bu proje, bir **VIP Transfer Rezervasyon Sistemi** üzerinden **Docker** temel kavramlarını (Image, Container, Port Mapping, Web Server) pratik etmek amacıyla geliştirilmiştir.

## 🎯 Projenin Amacı
Bir bilgisayar mühendisi olarak, statik bir web uygulamasını konteynerize etme sürecini deneyimlemek ve "Benim makinemde çalışıyor" sorununa Docker ile çözüm üretmek.

## 📁 Proje Yapısı
Proje, minimum bağımlılıkla maksimum öğrenme için 3 ana dosyadan oluşur:
- `index.html`: Tailwind CSS ile hazırlanmış minimalist arayüz.
- `app.js`: LocalStorage tabanlı veritabanı mantığı.
- `Dockerfile`: Projenin Nginx Alpine imajı ile paketlenme talimatları.

## 🐳 Docker Operasyonları

Bu projede Docker mantığını oturtmak için kullanılan temel adımlar:

### 1. Imaj Oluşturma (Build)
Statik dosyalarımızı Nginx web sunucusu içine paketlemek için:
```bash
docker build -t transfer-vibe-app .


2. Konteyner Çalıştırma (Run)
İmajı bir konteyner olarak ayağa kaldırmak ve port yönlendirmesi yapmak için:

Bash
docker run -d -p 8080:80 --name transfer-vibe-container transfer-vibe-app
-p 8080:80: Bilgisayarımın 8080 portunu Docker'ın 80 portuna bağlar.

-d: Arka planda çalışmasını sağlar.

💡 Neler Öğrenildi?
Docker Desktop ve Daemon arasındaki iletişim.

nginx:alpine gibi hafif (lightweight) baz imajların kullanımı.

Konteynerlerin yaşam döngüsü (Stop, Remove, Start).

Port mapping (Bağlantı noktası eşleme) mantığı.

👤 Geliştirici: gnskerem
