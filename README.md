# Dilge Nisa Üstüntaş, kişisel CV sitesi

Türkçe ve İngilizce, açık ve koyu temalı statik site. Derleme adımı yoktur; `index.html` doğrudan tarayıcıda açılır.

## Yapı

    index.html          Sayfa iskeleti
    css/
      base.css          Renk değişkenleri ve ortak kurallar
      header.css        Üst menü
      hero.css          Giriş ve katman görünümü
      experience.css    Deneyim
      projects.css      Projeler
      education.css     Eğitim ve sertifikalar
      contact.css       İletişim ve alt bilgi
      assistant.css     Soru paneli
    js/
      i18n/tr.js        Türkçe metinler
      i18n/en.js        İngilizce metinler
      config.js         E-posta, bağlantılar, proje bilgileri
      app.js            Sayfayı oluşturma ve etkileşimler
      assistant.js      Soru paneli

## İçerik güncelleme

- Metin değiştirmek için `js/i18n/` altındaki iki dosyayı birlikte düzenleyin.
- Yeni proje eklerken `tr.js`, `en.js` ve `config.js` içindeki `projects` listelerine aynı sırada ekleyin.

- Soru ve cevaplar `tr.js` ve `en.js` dosyalarının sonundaki `assistant` bölümündedir.

## GitHub Pages ile yayınlama

Dosyaları bir deponun köküne gönderin, ardından Settings > Pages bölümünden ana dalı kaynak olarak seçin.
