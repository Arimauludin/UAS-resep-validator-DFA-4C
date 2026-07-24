# 🩺 DFA Medical Recipe Validator & Extractor

Aplikasi berbasis web interaktif untuk memvalidasi dan mengekstraksi komponen sintaksis kode resep obat digital menggunakan konsep **Deterministic Finite Automata (DFA)** dan **Regular Expression (Regex)**.

Proyek ini dibangun untuk memenuhi kriteria Evaluasi Ujian Akhir Semester (UAS) mata kuliah **Teori Bahasa dan Otomata**.

---

## 📌 Deskripsi Studi Kasus
Dalam sistem e-prescribing / resep obat digital, kesalahan format penginputan kode resep dapat memicu kegagalan sistem pemrosesan obat. Sistem ini bertindak sebagai *lexical analyzer* dan *validator* untuk memverifikasi apakah string input kode resep memenuhi aturan tata bahasa (*formal grammar*) yang telah ditetapkan sebelum disimpan ke dalam database.

### 🔤 Aturan Format Kode Resep:
`[KODE_DEPARTEMEN]-[DOSIS][SATUAN]-[KODE_OBAT]`
* **Kode Departemen**: 3–5 huruf kapital dilanjutkan 0–2 angka (Contoh: `POLI01`, `FAR02`).
* **Dosis & Satuan**: Angka diikuti satuan resmi (`MG`, `ML`, `TAB`, `CAP`).
* **Kode Obat**: 3–6 karakter alfanumerik (Contoh: `PCT`, `AMX`, `PAR01`).
* **Contoh Valid**: `POLI01-500MG-PCT`, `FAR02-10TAB-AMX`

---

## 🧮 Formalisasi Model Otomata (DFA)

Automata didefinisikan sebagai 5-tuple:
M = (Q, Σ, δ, q0, F)

1. **Q (State)**: {q0, q1, q2, q3, q4, q5, qE}
2. **Σ (Alfabet)**: {A-Z, 0-9, -}
3. **q0 (Initial State)**: q0
4. **F (Final / Accept State)**: {q5}
5. **qE**: Trap / Error State (Reject State)

### Alur Transisi State:
* q0 -> (Kode Dept) -> q1
* q1 -> ('-') -> q2
* q2 -> (Angka Dosis) -> q3
* q3 -> (Satuan Obat) -> q4
* q4 -> ('-' + Kode Obat) -> q5 [ACCEPT]

---

## 🛠️ Teknologi yang Digunakan
* **Backend**: Python 3.10+, Flask Web Framework
* **Frontend**: HTML5, Tailwind CSS, FontAwesome Icons
* **3D Animation**: Three.js (WebGL Visual Background)

---

## 🚀 Cara Instalasi dan Menjalankan Proyek Secara Lokal

### 1. Clone Repository
```bash
git clone [https://github.com/username-kamu/UAS-resep-validator-dfa-4C.git](https://github.com/username-kamu/UAS-resep-validator-dfa-4C.git)
cd UAS-resep-validator-dfa-4C