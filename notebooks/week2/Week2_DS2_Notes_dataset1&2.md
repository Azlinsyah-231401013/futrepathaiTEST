# Week 2 - DS2 Dataset Integration & Mapping

## Dataset yang Digunakan (Final Selection)

### Dataset 1: Skill & Career Recommendation Dataset

**Fungsi:** dasar sistem *career recommendation*

**Input:**

* Skill (multiple intelligence)

**Output:**

* Job profession

**Peran:**

* Melatih model machine learning (classification)
* Memberikan rekomendasi karir berdasarkan skill user

---

### Dataset 2: IT Job Roles Skills Dataset

**Fungsi:** dasar fitur *skill gap analysis*

**Berisi:**

* Job role
* Required skills

**Peran:**

* Menentukan skill yang dibutuhkan tiap pekerjaan
* Membandingkan skill user dengan kebutuhan job

---

## Mapping Fungsi Dataset

| Dataset   | Fungsi Utama          |
| --------- | --------------------- |
| Dataset 1 | Career Recommendation |
| Dataset 2 | Skill Gap Analysis    |

---

## Skill–Job Mapping (Draft Awal)

| Dataset 1 Job     | Dataset 2 Job       | Keterangan    |
| ----------------- | ------------------- | ------------- |
| data scientist    | data scientist      | direct match  |
| software engineer | software developer  | similar       |
| web developer     | front-end developer | partial match |

---

## Normalisasi Nama Job

Dilakukan preprocessing:

* lowercase
* trimming

**Temuan:**

* Nama job belum konsisten antar dataset
* Perlu penyamaan istilah (contoh: software engineer ≈ software developer)

---

## Identifikasi Job untuk MVP

Dipilih job yang:

* muncul di kedua dataset
* memiliki similarity tinggi

**Contoh:**

* Data Scientist
* Software Engineer
* Web Developer

---

## Gambaran Integrasi Dataset

Alur sistem:

1. User menginput skill
2. Dataset 1 menghasilkan rekomendasi job
3. Dataset 2 menyediakan required skills dari job tersebut
4. Sistem membandingkan:

   * skill user vs required skill
5. Output:

   * rekomendasi karir
   * skill gap
   * saran pengembangan skill

---

## Catatan Integrasi Data

* Perlu mapping job antar dataset
* Tidak semua job dapat langsung diintegrasikan
* Dibutuhkan threshold similarity (misalnya > 80%)
* Dataset 1 bersifat umum, dataset 2 lebih spesifik (IT)

---

## Kekurangan Dataset

1. Tidak ada data minat (interest)
2. Tidak ada career path
3. Tidak ada kategori job
4. Skill pada dataset 1 masih terlalu umum
5. Dataset 2 terbatas pada bidang IT

---

## Revisi Berdasarkan Project Plan

* Menambahkan dataset kedua untuk skill requirement
* Mengembangkan fitur skill gap
* Menyusun integrasi dua dataset
* Fokus pada MVP:

  * career recommendation
  * skill gap analysis

---

## Kesimpulan

Dataset 1 digunakan untuk menghasilkan rekomendasi karir,
sedangkan Dataset 2 digunakan untuk menganalisis skill gap.

Kombinasi kedua dataset memungkinkan sistem FuturePath AI menjadi lebih realistis dan informatif.
