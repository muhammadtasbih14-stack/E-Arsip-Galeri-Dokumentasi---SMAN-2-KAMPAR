/**
 * ============================================================================
 * KONFIGURASI EKSTERNAL — E-ARSIP & GALERI DOKUMENTASI INTERNAL
 * Sekolah : SMA Negeri 2 Kampar (NPSN: 10400348)
 * File    : config.js
 * ============================================================================
 *
 * CARA PENGGUNAAN:
 * 1. Letakkan file config.js ini dalam SATU FOLDER yang sama dengan
 *    file arsip-foto_v3.html (atau arsip-foto.html) dan logo.png.
 * 2. Setelah men-deploy GAS_Arsip.js sebagai Web App di Google Apps Script
 *    (Execute as: Me | Who has access: Anyone), salin URL Web App yang
 *    berakhiran /exec.
 * 3. Tempelkan URL tersebut di antara tanda kutip pada GAS_URL di bawah ini.
 * 4. Simpan dan unggah ulang config.js ke GitHub Pages / hosting.
 *    Jika tampilan belum berubah di browser, lakukan hard refresh (Ctrl+F5).
 *
 * CATATAN KEAMANAN & PEMELIHARAAN:
 * - Saat memperbarui file HTML di kemudian hari, URL server tidak akan hilang
 *   selama file config.js ini tidak ditimpa.
 * - Jangan menaruh PIN Admin, password, atau secret server di file ini.
 * ============================================================================
 */
window.ARSIP_CONFIG = Object.freeze({
  // Wajib diisi URL Web App Google Apps Script (harus berakhiran /exec)
  // Contoh format: 'https://script.google.com/macros/s/AKfycb.../exec'
  GAS_URL: 'https://script.google.com/macros/s/AKfycby5MRz7kOCqr1ZJ2rGzFetq__K9xRxngrQO4Eoy5naXoTcJrut134gQ05-tStJlCaVF/exec',

  // Opsional: batas waktu auto-logout saat tidak ada aktivitas (dalam menit, min. 5)
  IDLE_LOGOUT_MINUTES: 60
});
