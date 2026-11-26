// Tabel riwayat solve.
import { VARIABEL_OUTPUT } from "../fuzzy/config.js";
import { esc, r, badge } from "./format.js";

export function renderHistory(wadah, daftar, { kolom, arah }) {
  if (daftar.length === 0) {
    wadah.innerHTML = `<p class="catatan">Belum ada riwayat. Hitung dari input manual atau lakukan solve.</p>`;
    return;
  }
  const faktor = arah === "ascending" ? 1 : -1;
  const terurut = [...daftar].sort((a, b) => {
    const selisih = kolom === "waktuISO"
      ? Date.parse(a.waktuISO) - Date.parse(b.waktuISO)
      : a[kolom] - b[kolom];
    return faktor * selisih;
  });
  const header = (k, label) => {
    const aktif = k === kolom;
    const atribut = aktif ? ` aria-sort="${arah}"` : "";
    const panah = aktif ? ` <span aria-hidden="true">${arah === "ascending" ? "↑" : "↓"}</span>` : "";
    return `<th scope="col"${atribut}><button type="button" data-urut="${k}">${label}${panah}</button></th>`;
  };
  const baris = terurut
    .map((it) => {
      const jam = new Date(it.waktuISO);
      const tgl = jam.toLocaleDateString("id-ID", { day: "2-digit", month: "short" });
      const pukul = jam.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      const warna = VARIABEL_OUTPUT.skor.himpunan[it.kategori]?.warna ?? "#888";
      return `<tr>
        <td>${esc(tgl)} <span class="catatan">${esc(pukul)}</span></td>
        <td>${esc(it.sumber)}</td>
        <td class="num">${r(it.waktu)}</td>
        <td class="num">${r(it.gerakan, 0)}</td>
        <td class="num">${r(it.tps)}</td>
        <td class="num">${r(it.jeda, 1)}%</td>
        <td class="num"><b>${Number(it.skor).toFixed(2)}</b></td>
        <td>${badge(it.kategori, warna)}</td>
        <td><button type="button" class="btn kecil" data-lihat="${esc(it.id)}">Lihat</button></td>
      </tr>`;
    })
    .join("");
  wadah.innerHTML = `<div class="tabel-wrap"><table class="kecil">
    <thead><tr>${header("waktuISO", "Jam")}<th>Sumber</th>${header("waktu", "Waktu (s)")}
      ${header("gerakan", "Gerakan")}${header("tps", "TPS")}${header("jeda", "Jeda")}
      ${header("skor", "Skor")}<th>Kategori</th><th></th></tr></thead>
    <tbody>${baris}</tbody></table></div>`;
}
