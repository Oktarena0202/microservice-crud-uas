# Sistem CRUD Microservice – UAS

## Deskripsi Proyek
Proyek ini merupakan aplikasi CRUD Database yang dibangun dengan menerapkan arsitektur microservice.
Sistem terdiri dari beberapa service yang berdiri sendiri dan berkomunikasi menggunakan REST API
dengan format data JSON.

Studi kasus yang digunakan adalah pengelolaan data mahasiswa.

## Arsitektur Microservice
Sistem dibagi menjadi dua service utama:
1. Mahasiswa Service
2. Nilai Service

Diagram Arsitektur:
Client → REST API → Microservice → Database

## Penjelasan Service

### 1. Mahasiswa Service
Service ini bertanggung jawab untuk mengelola data mahasiswa.

Fitur:
- Menambah data mahasiswa
- Melihat data mahasiswa
- Mengubah data mahasiswa
- Menghapus data mahasiswa

### 2. Nilai Service
Service ini bertanggung jawab untuk mengelola data nilai mahasiswa.

Fitur:
- Menambah data nilai
- Melihat data nilai
- Mengubah data nilai
- Menghapus data nilai

## Endpoint API

### Mahasiswa Service
- POST /mahasiswa
- GET /mahasiswa
- PUT /mahasiswa/:id
- DELETE /mahasiswa/:id

### Nilai Service
- POST /nilai
- GET /nilai
- PUT /nilai/:id
- DELETE /nilai/:id

## Teknologi yang Digunakan
- Node.js
- Express.js
- MySQL
- REST API (JSON)
- GitHub

## Cara Menjalankan Aplikasi

1. Clone repository
git clone https://github.com/Oktarena0202/microservice-crud-uas.git

2. Masuk ke masing-masing service
cd mahasiswa-service
npm install
node app.js

cd nilai-service
npm install
node app.js

## Pengujian
Pengujian dilakukan menggunakan Postman dengan mencoba seluruh endpoint CRUD.

## Kesimpulan
Sistem CRUD dengan arsitektur microservice memudahkan pengelolaan data dan pengembangan aplikasi
karena setiap service memiliki tanggung jawab dan database yang terpisah.
