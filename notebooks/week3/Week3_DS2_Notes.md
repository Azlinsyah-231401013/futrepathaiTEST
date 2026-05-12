# Week 3 — Dataset Integration & Recommendation Logic

## 1. Dataset Overview

Pada tahap ini digunakan dua dataset utama:

### Dataset 1 — Skill & Career Recommendation

Digunakan untuk menghasilkan rekomendasi pekerjaan berdasarkan profil skill user (multiple intelligence).

### Dataset 2 — IT Job Roles Skills

Digunakan untuk mengetahui skill yang dibutuhkan oleh setiap job role serta untuk analisis skill gap.

---

## 2. Data Cleaning & Preprocessing

Langkah yang dilakukan:

* Menghapus kolom tidak relevan (`Sr.No`, `Student ID`)
* Normalisasi teks:

  * lowercase
  * menghapus whitespace
* Standarisasi nama job menggunakan mapping

---

## 3. Job Normalization

Dilakukan mapping untuk menyamakan nama job antar dataset.

Contoh:

* software engineer → software developer
* computer programmer → software developer
* web developer → frontend developer

Tujuan:

* Menghindari mismatch antar dataset
* Meningkatkan jumlah overlap job

---

## 4. Overlap Analysis

Dilakukan pengecekan job yang sama antara kedua dataset.

Hasil:

* Overlap awal sangat kecil
* Setelah mapping, job mulai dapat terhubung

---

## 5. Dataset Filtering

Dilakukan filtering:

* `df1_valid` → hanya job yang ada di dataset 2
* `df1_mvp` → subset untuk MVP
* `df2_mvp` → subset job yang relevan

---

## 6. Recommendation Logic

Metode yang digunakan:

* Distance-based (selisih nilai)

Langkah:

1. Mengambil data skill user
2. Menghitung selisih dengan data dataset
3. Menentukan job dengan nilai paling mendekati

Output:

* Job recommendation

---

## 7. Skill Gap Analysis

Langkah:

1. Mengambil job hasil rekomendasi
2. Mengambil required skills dari dataset 2
3. Membandingkan dengan skill user
4. Menghasilkan daftar skill yang belum dimiliki

Output:

* Skill gap list

---

## 8. Integrasi Sistem

Alur sistem:

User Skill → Dataset 1 → Job Recommendation
Job Recommendation → Dataset 2 → Required Skills
Required Skills - User Skills → Skill Gap

---

## 9. Kendala

* Perbedaan nama job antar dataset
* Overlap job terbatas
* Perbedaan format skill (case sensitive)
* Dataset 1 belum berbasis skill nyata

---

## 10. Kesimpulan

* Dataset 1 efektif untuk rekomendasi
* Dataset 2 efektif untuk skill gap
* Integrasi berhasil setelah normalisasi
* Sistem sudah dapat digunakan sebagai MVP sederhana
