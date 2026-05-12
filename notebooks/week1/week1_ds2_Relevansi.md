# Week 1 - DS2 Dataset Relevance

## Dataset
Skill & Career Recommendation Dataset

---

## 1. Relevansi terhadap Fitur Project

### 1.1 Rekomendasi Karir
**Status: Sangat Cocok (✅)**

Dataset memiliki hubungan langsung antara:
- Input: skill (Linguistic, Logical, Musical, dll)
- Output: Job Profession

Sehingga:
- Dapat digunakan untuk membangun model machine learning (classification)
- Sistem dapat memetakan skill user menjadi rekomendasi karir

**Kesimpulan:**  
Dataset sangat relevan dan cukup untuk fitur rekomendasi karir.

---

## 2. Mapping Sistem

### 2.1 Input User
- Skill (nilai kemampuan) → sesuai dengan dataset  
- Minat → tidak tersedia di dataset  

---

### 2.2 Output Sistem
- Rekomendasi karir  
- (Opsional) Top 3 karir  
- Skill gap (jika ada data tambahan)  
- Saran pengembangan skill  

---

### 2.3 Bagian Dataset yang Digunakan
- Kolom skill (8 jenis intelligence)  
- Job Profession (target/output)  
- P1–P8 (opsional sebagai fitur tambahan)  

---

### 2.4 Bagian yang Tidak Digunakan
- Student ID  
- Sr.No  

---

## 3. Identifikasi Kekurangan Data
1. Tidak terdapat data minat (interest)  
2. Skill masih bersifat umum dan tidak spesifik industri  
3. Tidak ada data kebutuhan skill tiap pekerjaan (job requirement)  
4. Tidak ada informasi jalur karir (career path)  
5. Dataset kemungkinan bukan data real-world  

---

## 4. Usulan Dataset Tambahan

### 4.1 Dataset Job Requirement (WAJIB)
Digunakan untuk:
- Menentukan skill yang dibutuhkan tiap profesi  
- Mendukung fitur skill gap  

---

### 4.2 Dataset Minat (Interest)
Digunakan untuk:
- Menyesuaikan rekomendasi dengan preferensi user  

---

### 4.3 Dataset Skill Detail
Contoh:
- Python  
- SQL  
- UI/UX  

Digunakan untuk:
- Membuat sistem lebih relevan dengan kebutuhan industri  

---

## 5. Gambaran Penggunaan Dataset dalam Sistem

Alur sistem:
1. User menginput skill  
2. Sistem memproses menggunakan model machine learning (dataset ini)  
3. Sistem menghasilkan rekomendasi karir  
4. (Jika ada data tambahan):
   - Membandingkan skill user dengan kebutuhan job  
   - Menampilkan skill gap  
   - Memberikan saran pengembangan  

---

## 6. Kesimpulan
Dataset ini cocok digunakan sebagai dasar untuk fitur rekomendasi karir.  
Namun, dataset belum mendukung fitur skill gap dan career navigation karena tidak memiliki informasi kebutuhan skill dan jalur karir.  

Oleh karena itu, diperlukan dataset tambahan agar sistem dapat berjalan lebih lengkap dan realistis.
