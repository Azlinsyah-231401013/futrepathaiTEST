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

## Normalisasi Job Title (Final Mapping)

Untuk menyelaraskan kedua dataset, dilakukan mapping manual:

| Dataset 1         | Dataset 2           | Final Label        |
| ----------------- | ------------------- | ------------------ |
| software engineer | software developer  | software developer |
| web developer     | front-end developer | frontend developer |
| data scientist    | data scientist      | data scientist     |
| data analyst      | data analyst        | data analyst       |

**Kesimpulan:**

* Digunakan **standard job title (final label)**
* Mapping ini akan digunakan dalam proses integrasi sistem

---

## Final Job untuk MVP

Berdasarkan overlap kedua dataset, dipilih job berikut:

* Data Scientist
* Data Analyst
* Software Developer
* Frontend Developer

**Alasan:**

* Tersedia di kedua dataset
* Memiliki kesamaan tinggi
* Representatif untuk sistem awal (MVP)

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
* Mapping job digunakan sebagai penghubung antara recommendation dan skill gap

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

---
