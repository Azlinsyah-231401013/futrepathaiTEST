# Week 2 - DS1 Notes

## Fokus Kerja
Pada Week 2, saya fokus pada perapian struktur data dan cleaning awal dataset yang akan digunakan dalam proyek FuturePath AI.

## Dataset yang Digunakan
1. **Dataset utama**: `skill_career_recommendation_raw.xlsx`
   - digunakan sebagai baseline career recommendation

2. **Dataset pendukung**: `it_job_roles_skills_raw.csv`
   - digunakan untuk mendukung skill gap analysis

## Pekerjaan yang Dilakukan
- memastikan dua dataset final telah disimpan di folder `data/raw`
- membuat notebook kerja Week 2 untuk cleaning awal
- memuat dataset utama dan dataset pendukung
- melakukan pengecekan duplicate pada dataset kedua
- menghapus data duplicate pada dataset kedua
- menyeleksi kolom penting dari dataset kedua
- menyimpan hasil cleaning ke folder `data/processed`

## Hasil Cleaning Dataset 2
- shape sebelum cleaning: **(493, 4)**
- jumlah duplicate sebelum cleaning: **7**
- shape sesudah cleaning: **(486, 4)**
- jumlah duplicate sesudah cleaning: **0**

## Kolom Penting Dataset 2
- `Job Title`
- `Skills`
- `Certifications`

## File Hasil
- `it_job_roles_skills_clean.csv`

## Hasil Tinjauan Kolom Penting

### Dataset 1
Kolom penting yang dipilih:
- Job profession
- Linguistic
- Musical
- Bodily
- Logical - Mathematical
- Spatial-Visualization
- Interpersonal
- Intrapersonal
- Naturalist

Dataset ini digunakan sebagai dasar baseline recommendation karena memuat hubungan antara profil kemampuan dan profesi.

### Dataset 2
Kolom penting yang dipilih:
- Job Title
- Job Description
- Skills
- Certifications

Dataset ini digunakan sebagai pendukung skill gap analysis karena memuat informasi role, skill yang dibutuhkan, dan sertifikasi pendukung.
- `it_job_roles_skills_selected.csv`

## Kesimpulan
Dataset kedua berhasil dibersihkan dari data duplikat dan sudah memiliki versi yang lebih siap digunakan untuk mendukung analisis skill gap pada sistem FuturePath AI.
