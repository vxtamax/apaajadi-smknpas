# SMKN Pasirian — Official Link Hub

Landing page modern pengganti Linktree / s.id untuk bio Instagram **SMKN Pasirian**, siap deploy ke **Vercel** tanpa build step, dan mendukung update otomatis lewat **Google Sheets**.

---

## Cara Update Data Otomatis via Google Sheets (Tanpa Edit Kode!)

### 1. Buat Google Sheets Baru
Isi 2 kolom (`A` = `key`, `B` = `value`) seperti ini:

| key | value |
| :--- | :--- |
| `announcement_active` | `true` |
| `announcement_tag` | `Info Terbaru` |
| `announcement_text` | `SPMB / Kegiatan terbaru SMKN Pasirian sedang berlangsung!` |
| `announcement_cta_text` | `Lihat Web` |
| `announcement_cta_url` | `https://www.smkpasirian-lmj.sch.id/` |
| `event_active` | `true` |
| `event_badge` | `Event Berlangsung` |
| `event_url` | `https://drive.google.com/drive/folders/ID_FOLDER_KAMU` |
| `event_title` | *(otomatis terisi oleh Apps Script)* |
| `event_file_count` | *(otomatis terisi oleh Apps Script)* |
| `event_date` | `Des 2026` |
| `event_description` | `Klik untuk membuka dokumentasi foto & video kegiatan.` |
| `wa_number` | `6281234567890` |

### 2. Publish Google Sheets sebagai CSV
1. Di Google Sheets, klik **File → Share → Publish to web** (*Bagikan → Publikasikan ke web*).
2. Pilih **Sheet1** dan format **Comma-separated values (.csv)**, lalu klik **Publish**.
3. Salin URL CSV yang muncul, lalu tempel ke `googleSheetCsvUrl` di file `data.js`.

### 3. (Opsional) Otomatis Baca Judul Folder & Jumlah File Google Drive!
Supaya saat kamu ganti `event_url` di Google Sheets, **judul folder & jumlah foto/file otomatis terisi sendiri**:
1. Di Google Sheets, buka **Extensions → Apps Script**.
2. Hapus isi editor, lalu tempel kode berikut dan klik **Save**:

```javascript
function syncDriveFolderInfo() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  let urlRow = -1, titleRow = -1, countRow = -1, folderUrl = "";

  for (let i = 0; i < data.length; i++) {
    if (data[i][0] === "event_url") { urlRow = i + 1; folderUrl = String(data[i][1]); }
    if (data[i][0] === "event_title") titleRow = i + 1;
    if (data[i][0] === "event_file_count") countRow = i + 1;
  }

  const match = folderUrl.match(/folders\/([a-zA-Z0-9_-]+)/);
  if (!match) return;

  const folder = DriveApp.getFolderById(match[1]);
  const files = folder.getFiles();
  let count = 0;
  while (files.hasNext()) { files.next(); count++; }

  if (titleRow > 0) sheet.getRange(titleRow, 2).setValue(folder.getName());
  if (countRow > 0) sheet.getRange(countRow, 2).setValue(count + " File & Foto");
}
```

3. Klik tombol **Run** sekali untuk memberi izin akses Google Drive, atau pasang **Trigger** (*jam / onEdit*) agar otomatis jalan tiap kali kamu mengganti link `event_url`!

---

## Cara Online-kan ke Vercel
1. Push folder ini ke GitHub repository, lalu import di [vercel.com](https://vercel.com), **atau**
2. Install Vercel CLI (`npm i -g vercel`) lalu jalankan `vercel` di folder ini.
