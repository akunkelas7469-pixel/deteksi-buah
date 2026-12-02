<div align="center">

# AI MENDETEKSI BUAH

**A browser-based YOLO26 development starter — build, test, and share computer-vision projects.**

KATA PENGANTAR
Puji syukur ke hadirat Tuhan Yang Maha Esa karena atas rahmat-Nya laporan proyek berjudul “Sistem Deteksi Buah Menggunakan YOLO26” ini dapat disusun. Laporan ini dibuat untuk menjelaskan tahapan pembuatan sistem deteksi buah, mulai dari pengumpulan dataset, anotasi, persiapan data, pelatihan model, hingga pengujian.
Kami menyadari bahwa laporan ini masih memiliki kekurangan. Oleh karena itu, kritik dan saran yang membangun sangat diharapkan agar proyek ini dapat dikembangkan menjadi lebih baik. Semoga laporan ini bermanfaat bagi pembaca.

DAFTAR ISI

KATA PENGANTAR
DAFTAR ISI
01 BAB I  PENDAHULUAN
02 BAB II LANDASAN TEORI
03 BAB III METODOLOGI
04 BAB IV HASIL DAN PEMBAHASAN
05 BAB V PENUTUP

BAB I – PENDAHULUAN
1.1 Latar Belakang
Perkembangan teknologi kecerdasan buatan (Artificial Intelligence/AI) memungkinkan komputer mengenali dan menganalisis objek melalui gambar. Salah satu penerapannya adalah deteksi buah secara otomatis. Teknologi Computer Vision dan Object Detection dapat membantu komputer mengenali jenis buah berdasarkan gambar yang diberikan.
Pada proyek ini digunakan YOLO26 sebagai model deteksi objek. Dataset buah disiapkan dan diberi anotasi agar model dapat dilatih mengenali lima kelas, yaitu apel, pisang, jeruk, mangga, dan semangka.
1.2 Rumusan Masalah
1. Bagaimana menyiapkan dataset gambar buah untuk deteksi objek?
2. Bagaimana melakukan anotasi dan pelatihan model YOLO26?
3. Bagaimana menguji model untuk mengenali jenis buah?
1.3 Tujuan Proyek
1. Membuat sistem deteksi lima jenis buah menggunakan YOLO26.
2. Memahami proses pengumpulan dataset, anotasi, training, dan testing.
3. Menerapkan teknologi AI dan Computer Vision dalam proyek sederhana.
1.4 Manfaat Proyek
Proyek ini menambah pengetahuan tentang deteksi objek, penggunaan Roboflow, pemrograman Python, serta pelatihan model AI menggunakan Google Colab.

BAB II – LANDASAN TEORI
2.1 Artificial Intelligence
Artificial Intelligence (AI) adalah teknologi yang memungkinkan komputer melakukan tugas yang biasanya membutuhkan kecerdasan manusia, seperti mengenali pola dan mengambil keputusan berdasarkan data.
2.2 Computer Vision
Computer Vision merupakan bidang AI yang membantu komputer memperoleh informasi dari gambar atau video.
2.3 Object Detection
Object Detection adalah proses menemukan lokasi dan mengenali objek pada gambar. Hasilnya dapat ditampilkan menggunakan kotak pembatas atau bounding box dan label objek.
2.4 YOLO26
YOLO26 adalah model deteksi objek dari keluarga YOLO (You Only Look Once). Model ini digunakan untuk mengenali objek pada gambar dan menghasilkan lokasi serta kelas objek yang terdeteksi.
2.5 Roboflow
Roboflow merupakan platform untuk mengelola dataset gambar, memberi anotasi, dan menyiapkan data untuk pelatihan model computer vision.
2.6 Python dan Google Colab
Python merupakan bahasa pemrograman yang dapat digunakan dalam pengembangan AI. Google Colab adalah lingkungan notebook berbasis cloud yang dapat digunakan untuk menjalankan kode Python dan proses training.

BAB III – METODOLOGI PROYEK
3.1 Alat dan Bahan
Alat dan bahan yang digunakan dalam proyek ini meliputi laptop atau komputer, dataset gambar buah, Python, YOLO26, Roboflow, dan Google Colab.
3.2 Pengumpulan Dataset
Dataset dikumpulkan dari gambar lima jenis buah, yaitu apel, pisang, jeruk, mangga, dan semangka. Gambar dipilih dan dikelompokkan berdasarkan kelas agar mudah diproses pada tahap berikutnya.
3.3 Anotasi Dataset
Gambar diunggah ke Roboflow. Setiap buah diberi bounding box dan label sesuai kelasnya. Anotasi harus dilakukan dengan teliti agar informasi lokasi dan jenis objek pada gambar sesuai.
3.4 Preprocessing dan Pembagian Data
Dataset disiapkan sesuai kebutuhan model. Jika digunakan, preprocessing dan augmentation dilakukan untuk menyiapkan atau menambah variasi data. Dataset kemudian dibagi menjadi data training, validation, dan testing sesuai konfigurasi proyek.
3.5 Training Model
Model YOLO26 dilatih menggunakan dataset yang telah disiapkan. Proses training dijalankan melalui lingkungan Python/Google Colab sesuai konfigurasi yang digunakan dalam proyek.
3.6 Pengujian Model
Pengujian dilakukan menggunakan gambar buah yang berbeda dari data training. Hasilnya diamati melalui label dan bounding box yang ditampilkan model. Nilai metrik dan confidence dicatat berdasarkan hasil pengujian sebenarnya.

BAB IV – HASIL DAN PEMBAHASAN
4.1 Kelas Objek

Apel
Pisang
Jeruk
Mangga
Semangka

4.2 Hasil Pengujian
Pada tahap ini, model diuji menggunakan gambar buah. Hasil deteksi harus dilengkapi dengan bukti berupa screenshot hasil prediksi dan metrics training. Karena nilai hasil proyek belum diberikan, bagian angka akurasi, precision, recall, mAP, loss, dan confidence tidak diisi dengan perkiraan.
4.3 Dokumentasi yang Harus Ditambahkan
<img width="1920" height="1080" alt="Screenshot (3)" src="https://github.com/user-attachments/assets/e353e0da-86af-4b38-835c-f4f1c36c11d5" />
<img width="1600" height="711" alt="WhatsApp Image 2026-12-02 at 14 04 05 buah" src="https://github.com/user-attachments/assets/c8ae01f6-92f8-40de-99b2-d2b20a532e8b" />

BAB V – PENUTUP
5.1 Kesimpulan
Proyek ini menerapkan YOLO26 untuk mendeteksi lima jenis buah, yaitu apel, pisang, jeruk, mangga, dan semangka. Tahapan utama proyek meliputi pengumpulan dataset, anotasi, persiapan data, training, dan pengujian model. Keberhasilan model harus dinilai berdasarkan hasil pengujian dan metrics yang diperoleh.
5.2 Saran
1. Menambah jumlah dan variasi gambar pada dataset.
2. Memastikan anotasi dan label sudah tepat.
3. Melakukan pengujian pada kondisi gambar yang berbeda.
4. Mencatat dan melaporkan metrics berdasarkan hasil training yang sebenarnya.
DAFTAR PUSTAKA

https://colab.research.google.com/
