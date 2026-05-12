# Week 1 - DS2 Dataset Relevance

## Dataset
Skill & Career Recommendation Dataset

---

## Initial Findings
- File format: CSV
- Shape: ±3600 rows x 21 columns
- Target column: Job Profession
- Duplicate rows: 0 (perlu dicek ulang di EDA)

---

## Feature Overview
- Skill features:
  - Linguistic  
  - Logical-Mathematical  
  - Musical  
  - Bodily-Kinesthetic  
  - Spatial-Visualization  
  - Interpersonal  
  - Intrapersonal  
  - Naturalistic  

- Academic features:
  - P1 – P8 (performance)

- Other columns:
  - Course (banyak missing value)
  - Sr.No (tidak relevan)

---

## Relevance to Project Features

### 1. Career Recommendation
- Dataset memiliki mapping langsung antara skill dan job profession
- Dapat digunakan untuk model classification

Conclusion:
Dataset sangat cocok untuk fitur rekomendasi karir

---

### 2. Skill Gap
- Dataset tidak memiliki data kebutuhan skill tiap pekerjaan
- Tidak ada perbandingan antara skill user dan requirement job

Conclusion:
Dataset tidak mendukung fitur skill gap

---

### 3. Career Navigation
- Tidak terdapat informasi jalur karir
- Tidak ada level pekerjaan (junior, senior, dll)

Conclusion:
Dataset hanya memberikan output karir, bukan proses menuju karir

---

## Missing Values
- Course: banyak missing
- Beberapa kolom P (minor missing)

---

## Notes
- Dataset cocok sebagai baseline (MVP)
- Skill masih general (multiple intelligence)
- Tidak mencerminkan skill industri
- Perlu preprocessing sebelum modeling

---

## Recommended Additional Data
- Job requirement dataset
- Interest dataset
- Real-world skill dataset
- Career path dataset (optional)

---

## Conclusion
Dataset cukup untuk rekomendasi karir, namun belum mendukung fitur skill gap dan career navigation secara optimal.
