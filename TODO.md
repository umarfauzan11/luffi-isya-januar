# TODO - Implement `karya` gallery (foto + video)

## Plan (ringkas)
1. Tambahkan data list karya dari folder `public/assets/video/Karya` (file: 1.mp4, 2.mp4, 3.jpeg, 4.mp4, 5.mp4, 6.jpeg).
2. Implement `Gallery` di section `#karya` pada `src/App.jsx`:
   - Render grid thumbnail (jpeg tampil, mp4 tampil thumbnail frame sederhana/cover image + badge play).
   - Click thumbnail membuka modal.
   - Modal menampilkan media:
     - foto via `<img>`
     - video via `<video controls>`.
3. Tambahkan CSS baru di `src/App.css` untuk styling grid, thumbnail, overlay play, dan modal responsif.
4. Pastikan aksesibilitas dasar:
   - modal bisa ditutup via tombol close dan klik overlay
   - `Escape` untuk close
5. Testing cepat:
   - build/run aplikasi
   - verifikasi semua media bisa dibuka

## Status
- [x] Step 1: Data list karya (6 file)
- [x] Step 2: Implement gallery grid + modal di App.jsx
- [x] Step 3: Tambahkan CSS styling
- [x] Step 4: A11y modal

- [x] Step 5: Testing build/run



