# NEMU_IMPLEMENTATION_PLAN.md
## Audit & Rencana Pengembangan NEMU Product Update v2.0

### 1. Ringkasan Kondisi Aplikasi Saat Ini
- **Arsitektur:** Aplikasi saat ini adalah **Single Page Application (SPA) Frontend-only** berbasis **React 18 + TypeScript + Vite + Tailwind CSS**.
- **Backend & Database:** **Belum tersedia** di workspace (`c:\laragon\www\Nemu-`). Seluruh data (`INITIAL_PLACES`, `INITIAL_SUBMISSIONS`, `INITIAL_REPORTS`) berasal dari `src/data/mockData.ts` dan disimpan di React state (`src/App.tsx`).
- **Autentikasi & Role:** Belum ada sistem login, registrasi, session, atau proteksi role. Tab `business` dan `admin` dapat diakses langsung dari `Navbar`.
- **Dokumen Referensi:** `NEMU_Product_Update_Specification_v2.0.md` tidak ditemukan di root workspace. Acuan yang tersedia adalah `PRD_NEMU_Lengkap_Detail_v1.1.md`, `SKILL_DESIGN_NEMU_STITCH.md`, dan instruksi pada Master Prompt v2.0.
- **Status Build Baseline:** `npm run build` (`tsc && vite build`) berhasil tanpa error setelah `npm install`.

---

### 2. Struktur Teknologi yang Digunakan
- **Frontend:** React `^18.3.1`, TypeScript `^5.7.2`, Vite `^6.1.0`
- **Styling & UI:** Tailwind CSS `^3.4.17` (dengan custom token `nemu.navy`, `nemu.forest`, `nemu.accent` di `tailwind.config.js`), `lucide-react` `^0.475.0`, `clsx`, `tailwind-merge`
- **Routing:** State-based tab navigation (`currentTab` di `src/App.tsx`), belum menggunakan `react-router-dom`.
- **Database/Backend:** Belum ada.

---

### 3. Daftar Fitur Existing
Berdasarkan audit `src/`:
- **Public Website:**
  - `HeroSection.tsx`: Hero dengan quick-theme intent & search.
  - `CategoryPills.tsx`: Filter cepat kategori.
  - `CuratedSection.tsx`: Bagian rekomendasi kurasi.
  - `SearchExplorePage.tsx` + `FilterSidebar.tsx` + `filterEngine.ts`: Pencarian dan filter multi-kriteria (district, category, budget, facilities, purposes, sorting).
  - `PlaceCard.tsx`, `PlaceDetailPage.tsx`, `PlaceDetailModal.tsx`: Tampilan kartu & detail tempat (foto, jam buka, menu, fasilitas, kontak, Google Maps).
  - `ReportModal.tsx`: Form pelaporan informasi tempat.
  - `CtaBanner.tsx`, `Footer.tsx`, `Navbar.tsx`.
- **Prototype Owner & Admin:**
  - `ClaimBusinessModal.tsx`: Modal klaim/pengajuan bisnis (perlu diganti/dihapus alur *Claim Business*-nya sesuai aturan v2.0).
  - `BusinessDashboard.tsx`: Prototype dashboard pemilik usaha.
  - `AdminConsole.tsx`: Prototype konsol admin.

---

### 4. Rencana Perubahan (Phased Implementation)
- **PHASE 0 — Audit & Backup:** Selesai (git clean, baseline build terverifikasi, `NEMU_IMPLEMENTATION_PLAN.md` dibuat).
- **PHASE 1 — Backend, Database, Role & Authorization:**
  - Menyiapkan backend API + database terintegrasi (misalnya Node.js + Express + SQLite/better-sqlite3 atau sesuai konfirmasi user) agar autentikasi, role (`USER`, `OWNER`, `ADMIN`), dan data persisten berjalan nyata.
  - Endpoint `/api/auth/register`, `/api/auth/register-owner`, `/api/auth/login`, `/api/auth/me`, `/api/auth/logout`.
  - Middleware autentikasi & otorisasi berbasis role + ownership validation.
- **PHASE 2 — Owner Registration & Dashboard:**
  - Halaman `/daftar-pemilik-usaha` (registrasi owner + pengajuan usaha baru, **tanpa** fitur Claim Business).
  - Status pengajuan (`Draft`, `Pending`, `Needs Revision`, `Approved`, `Rejected`, `Suspended`).
  - Dashboard Owner (`/owner/dashboard`, `/owner/business`, `/owner/business/menu`, `/owner/business/photos`, `/owner/business/hours`, `/owner/reviews`, `/owner/statistics`).
- **PHASE 3 — Admin Dashboard:**
  - Verifikasi pengajuan usaha (Approve transaksional, Request Revision, Reject dengan alasan).
  - Pengelolaan seluruh usaha, kategori/atribut, akun user & owner, moderasi ulasan, laporan, dan audit log.
- **PHASE 4 — User Features:**
  - Favorit (simpan/hapus, anti-duplikasi), Rating & Ulasan (login required, owner tidak bisa review usaha sendiri), Pelaporan ulasan/tempat.
- **PHASE 5 — Analytics:**
  - Event tracking nyata (`profile_view`, `contact_click`, `direction_click`, `favorite`, `review`) dengan periode 7 hari & 30 hari, membedakan "belum ada data" vs "0".
- **PHASE 6 — Testing & Deployment Preparation:**
  - Pengujian fungsional, otorisasi, regresi data existing, responsivitas, dan `NEMU_UPDATE_CHANGELOG.md`.

---

### 5. Rencana Database Migration (Additive)
Tabel yang akan disiapkan di database:
1. `users` (id, name, email, password_hash, role: `USER | OWNER | ADMIN`, status: `active | inactive`, created_at)
2. `businesses` (id, owner_id, name, slug, category, district, address, landmark, description, price_min, price_max, price_level, phone, whatsapp, instagram, maps_url, is_verified, is_sponsored, publication_status, created_at, updated_at)
3. `business_applications` (id, owner_id, business_name, category, district, address, description, phone, whatsapp, price_min, price_max, proof_url, status, admin_note, rejection_reason, reviewed_by, reviewed_at, created_at)
4. `business_hours`, `menu_items`, `business_photos`, `business_facilities`, `business_purposes`
5. `favorites` (user_id, business_id, unique constraint)
6. `reviews` (id, business_id, user_id, rating, comment, status: `visible | hidden`, owner_reply, replied_at, created_at)
7. `reports` (id, reporter_id, target_type: `business | review`, target_id, issue_type, notes, status: `New | Reviewing | Actioned | Closed`, created_at)
8. `analytics_events` (id, business_id, event_type, user_id, created_at)
9. `audit_logs` (id, admin_id, action, entity_type, entity_id, summary, reason, created_at)

---

### 6. Risiko dan Langkah Pencegahan
- **Konflik Spesifikasi:** Tidak adanya backend/database saat ini berarti fitur persisten, autentikasi server-side, dan audit log tidak dapat berjalan hanya di React state. Penambahan backend ringan (Express + SQLite) diperlukan tanpa mengubah UI/design system existing.
- **Kompatibilitas Fitur Existing:** Seluruh data `INITIAL_PLACES` akan di-seed ke database agar tidak ada data yang hilang, dan URL/slug lama tetap dipertahankan.
- **Keamanan:** Semua validasi role dan ownership wajib dilakukan di backend, bukan hanya conditional rendering di frontend.
