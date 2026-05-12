Insight Awal Hasil EDA
1. Distribusi nilai skill pada dataset 1

Hasil EDA menunjukkan bahwa distribusi nilai skill pada dataset 1 tidak merata. Skill dengan rata-rata tertinggi adalah Interpersonal, diikuti Logical - Mathematical dan Intrapersonal, sedangkan skill dengan rata-rata terendah adalah Musical dan Spatial-Visualization. Temuan ini menunjukkan bahwa profil kemampuan pada dataset cenderung lebih kuat pada aspek komunikasi, logika, dan pemahaman diri dibandingkan kemampuan musikal dan visual-spasial. Pola ini juga memperlihatkan bahwa fitur skill memiliki variasi yang cukup jelas untuk digunakan sebagai dasar analisis lebih lanjut dalam sistem recommendation.

2. Hubungan awal antara skill dan job profession

Analisis hubungan antara skill dan job profession menunjukkan bahwa setiap profesi memiliki profil skill rata-rata yang berbeda. Dataset memuat 72 profesi unik, sehingga cukup representatif untuk melihat pola awal keterkaitan antara kemampuan dan profesi. Perbedaan ini terlihat dari rata-rata skill tiap profesi, skill dominan pada masing-masing profesi, serta hasil perbandingan beberapa profesi seperti Astronomer dan Lawyer, yang memperlihatkan kombinasi skill yang tidak sama. Hal ini menunjukkan bahwa data skill memiliki hubungan awal yang relevan dengan jenis profesi dan layak digunakan sebagai dasar sistem career recommendation.

3. Skill dominan dapat membantu membedakan profesi

Hasil identifikasi skill dominan menunjukkan bahwa profesi tertentu memiliki kecenderungan kemampuan utama yang berbeda. Contohnya, beberapa profesi lebih menonjol pada Logical - Mathematical, sementara profesi lain lebih kuat pada Linguistic, Interpersonal, atau Naturalist. Temuan ini penting karena menunjukkan bahwa recommendation tidak cukup hanya melihat satu nilai skill saja, tetapi perlu mempertimbangkan kombinasi beberapa skill sekaligus agar hasil rekomendasi lebih relevan.

4. Implikasi untuk pengembangan sistem

Dari sisi data science, hasil EDA ini memperkuat bahwa dataset 1 cocok digunakan sebagai dasar baseline career recommendation, karena sudah menunjukkan hubungan yang cukup jelas antara profil skill dan job profession. Dari sisi integrasi sistem, hasil ini juga mendukung rancangan sebelumnya bahwa dataset 1 berfungsi untuk recommendation, sedangkan dataset 2 digunakan untuk skill gap analysis. Dengan demikian, hasil EDA dari dataset 1 dapat menjadi dasar bagi tim AI dalam menyusun logika recommendation, dan bagi tim FE/BE dalam menentukan field input skill serta cara menampilkan alasan rekomendasi ke pengguna.

5. Kesimpulan awal

Secara umum, hasil EDA awal menunjukkan bahwa data skill pada dataset 1 cukup informatif dan memiliki pola yang relevan terhadap profesi. Distribusi skill yang berbeda-beda, serta adanya perbedaan profil skill antar profesi, menjadi indikasi bahwa fitur skill dapat dipakai sebagai dasar untuk memetakan kecocokan pengguna dengan profesi tertentu. Insight ini menjadi fondasi awal untuk tahap berikutnya, yaitu penyusunan logika recommendation dan integrasi dengan skill gap analysis.
