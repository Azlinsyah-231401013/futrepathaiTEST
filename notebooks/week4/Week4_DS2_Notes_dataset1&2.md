# Week 4 — Dataset Finalization & Integration Notes

## 1. Tujuan Week 4

Pada tahap ini dilakukan finalisasi integrasi antara Dataset 1 dan Dataset 2 agar dapat digunakan oleh sistem AI dan backend.

Fokus utama:

* Finalisasi mapping job antar dataset
* Penyusunan tabel referensi role–skill
* Penyusunan format data untuk integrasi
* Validasi hasil recommendation dan skill gap

---

## 2. Finalisasi Mapping Dataset

Mapping dilakukan untuk menyamakan nama job antara Dataset 1 dan Dataset 2.

Contoh mapping:

* software engineer → software developer
* programmer → software developer
* computer programmer → software developer
* web developer → frontend developer

Hasil:

* Job title menjadi konsisten
* Overlap antar dataset meningkat
* Recommendation dapat terhubung dengan skill gap

---

## 3. Filtering Data Valid

Dilakukan filtering agar hanya job yang tersedia di Dataset 2 yang digunakan.

Langkah:

* Mengambil daftar job dari Dataset 2
* Menyaring Dataset 1 berdasarkan job tersebut

Hasil:

* Dataset lebih relevan
* Menghindari error saat integrasi

---

## 4. Pemilihan MVP Job

Dipilih beberapa job utama untuk MVP:

* software developer
* data scientist
* data analyst
* frontend developer

Tujuan:

* Menyederhanakan sistem awal
* Memastikan integrasi berjalan dengan baik

---

## 5. Tabel Referensi Role–Skill

Dibuat tabel referensi dari Dataset 2 dengan struktur:

* job_title
* skills
* certifications

Fungsi:

* Digunakan untuk analisis skill gap
* Menjadi referensi utama untuk backend

---

## 6. Rancangan Logika Sistem

### Recommendation

* Input: data kemampuan user (multiple intelligence)
* Proses: menghitung selisih nilai (distance)
* Output: job dengan nilai paling mendekati

### Skill Gap

* Input: job hasil recommendation + skill user
* Proses:

  * Mengambil required skills dari Dataset 2
  * Membandingkan dengan skill user
* Output:

  * daftar skill yang belum dimiliki

---

## 7. Format Data untuk Backend

### Input User

Berupa data numerik:

{
"linguistic": 19,
"logical_mathematical": 15,
"spatial_visualization": 5,
"interpersonal": 13,
"intrapersonal": 11,
"naturalist": 10
}

### Output Recommendation

{
"recommended_job": "software developer"
}

### Output Skill Gap

{
"job": "software developer",
"required_skills": ["programming", "python", "java"],
"skill_gap": ["java"]
}

---

## 8. Validasi Hasil

Hasil pengujian menunjukkan:

* Recommendation berhasil menghasilkan job yang relevan
* Job dapat ditemukan pada Dataset 2
* Skill gap berhasil dihitung

Contoh:

* Recommendation: software developer
* Required skills: Programming, Python, Java, dll
* Skill gap: skill yang belum dimiliki user

---

## 9. Kendala

* Perbedaan nama job antar dataset
* Overlap job masih terbatas
* Perbedaan format penulisan skill (case sensitive)
* Dataset 1 belum berbasis skill nyata

---

## 10. Kesimpulan

* Integrasi dataset berhasil dilakukan
* Mapping job menjadi faktor penting
* Sistem recommendation dan skill gap sudah berjalan
* Dataset siap digunakan untuk tahap backend dan AI

---
