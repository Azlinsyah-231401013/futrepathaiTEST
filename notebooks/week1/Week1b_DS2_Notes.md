# Week 1 - DS2 Dataset Integration (FuturePath AI)

## 📌 Overview
Pada tahap ini dilakukan analisis dan integrasi dua dataset untuk mendukung fitur utama pada sistem **FuturePath AI**, yaitu:
- Career Recommendation
- Skill Gap Analysis

Dataset yang digunakan:
1. Skill & Career Recommendation Dataset
2. IT Job Roles Skills Dataset

---

## 📊 Dataset 1: Skill & Career Recommendation Dataset

### Fungsi
Dataset ini digunakan sebagai dasar untuk:
- Memprediksi rekomendasi karir berdasarkan skill user
- Membangun model machine learning (classification)

### Struktur
- Input: Skill (Linguistic, Logical, Musical, dll)
- Output: Job Profession

### Peran dalam sistem
➡️ Core engine untuk **Career Recommendation**

---

## 📊 Dataset 2: IT Job Roles Skills Dataset

### Fungsi
Dataset ini digunakan untuk:
- Menentukan skill yang dibutuhkan untuk setiap job
- Analisis skill gap antara user dan kebutuhan industri

### Struktur
- Job Role
- Required Skills
- Category (opsional)

### Peran dalam sistem
➡️ Core engine untuk **Skill Gap Analysis**

---

## 🔗 Integrasi Kedua Dataset

### Tujuan Integrasi
Menggabungkan:
- Prediksi karir (Dataset 1)
- Kebutuhan skill real (Dataset 2)

Sehingga sistem dapat:
- Memberikan rekomendasi karir
- Menampilkan kekurangan skill (skill gap)
- Memberikan saran pengembangan

---

## 🔧 Normalisasi Job Title

### Masalah
Nama job antar dataset tidak selalu sama, contoh:
- "Software Engineer"
- "Software Developer"

### Solusi
Dilakukan preprocessing:
- Lowercase
- Strip whitespace
- Fuzzy matching (approximate matching)

---

## 🔄 Alur Sistem (Integration Flow)

1. User menginput skill
2. Dataset 1 memproses → menghasilkan rekomendasi job
3. Job hasil → dicocokkan dengan Dataset 2
4. Dataset 2 memberikan:
   - Required skills
5. Sistem membandingkan:
   - Skill user vs required skills
6. Output:
   - Rekomendasi karir
   - Skill gap
   - Saran pengembangan skill

---

## 📌 Mapping Fungsi Dataset

| Fitur Sistem            | Dataset Digunakan |
|------------------------|------------------|
| Career Recommendation  | Dataset 1        |
| Skill Gap Analysis     | Dataset 2        |
| Skill Development      | Dataset 2        |

---

## ✅ Kelebihan Integrasi

- Dataset 1 memberikan fondasi prediksi karir
- Dataset 2 memberikan insight kebutuhan industri
- Kombinasi menghasilkan sistem yang lebih realistis

---

## ⚠️ Keterbatasan (Gap)

1. Tidak semua job overlap antar dataset
2. Dataset 1 menggunakan skill yang masih umum
3. Dataset 2 fokus pada bidang IT saja
4. Tidak terdapat data minat (interest)
5. Tidak ada informasi career path

---

## 💡 Rencana Pengembangan

Untuk meningkatkan kualitas sistem:
- Tambah dataset minat (interest)
- Tambah dataset job requirement yang lebih luas
- Normalisasi job title lebih advanced (NLP)
- Tambahkan career path mapping

---

## 🏁 Kesimpulan

Dataset 1 dan Dataset 2 saling melengkapi dalam membangun sistem FuturePath AI.

- Dataset 1 → menghasilkan rekomendasi karir
- Dataset 2 → memberikan analisis kebutuhan skill

Integrasi keduanya memungkinkan sistem memberikan output yang lebih informatif, yaitu:
- Rekomendasi karir
- Analisis skill gap
- Saran pengembangan skill

---
