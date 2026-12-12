import { KASUS_UJI } from "../content/kasusUji.js";
import { infer } from "../fuzzy/mamdani.js";
// Render bagian statis halaman Cara Kerja. Semua angka dibaca dari config.js,
// jadi jika config diubah, tabel dan grafik di sini ikut berubah.
import {
  VARIABEL_INPUT,
  VARIABEL_OUTPUT,
  RULES,
  PEMETAAN_POIN,
  AMBANG_REKOMENDASI,
  BATAS_JEDA_MS,
} from "../fuzzy/config.js";
import { fuzzifikasi } from "../fuzzy/membership.js";
import { ATURAN_REKOMENDASI, REKOMENDASI_SEIMBANG } from "../fuzzy/recommendation.js";
import { hitungStatistik } from "../cube/solveTracker.js";
import { gambarKeanggotaan } from "./charts.js";
import { REFERENSI } from "../content/referensi.js";
import { TIM } from "../content/tim.js";
import {
  METODE_WAWANCARA,
  PROFIL_PAKAR,
  REKAP_JAWABAN_PAKAR,
  KUTIPAN_SAMAR,
  LANGKAH_OLAH_PAKAR,
  TABEL_OLAH_PAKAR,
} from "../content/pakar.js";
import { f, r, esc, badge } from "./format.js";

const SEMUA_VAR = [
  ["tps", VARIABEL_INPUT.tps, "input"],
  ["gerakan", VARIABEL_INPUT.gerakan, "input"],
  ["jeda", VARIABEL_INPUT.jeda, "input"],
  ["skor", VARIABEL_OUTPUT.skor, "output"],
];

function bentuk([a, b, c, d]) {
  if (a === b) return "bahu kiri";
  if (c === d) return "bahu kanan";
  return "trapesium";
}

// ---------- Bagian 2: contoh batas tegas vs fuzzy ----------
export function renderDemoCrisp(wadah) {
  const v = VARIABEL_INPUT.tps;
  // Titik silang himpunan sedang dan cepat.
  const [a, b] = v.himpunan.cepat.param;
  const batas = (a + b) / 2;
  const nilai = [batas - 0.1, batas + 0.1];
  const baris = nilai
    .map((x) => {
      const mu = fuzzifikasi(x, v);
      const crisp = x >= batas ? "cepat" : "sedang";
      const fuzzy = Object.entries(mu)
        .filter(([, m]) => m > 0)
        .map(([n, m]) => `${badge(n, v.himpunan[n].warna)} ${f(m)}`)
        .join(" ");
      return `<tr><td class="num"><b>${r(x)}</b></td><td>${badge(crisp, v.himpunan[crisp].warna)} saja</td><td>${fuzzy}</td></tr>`;
    })
    .join("");
  wadah.innerHTML = `<div class="tabel-wrap"><table class="kecil">
    <thead><tr><th class="num">TPS</th><th>Logika tegas (batas ${r(batas)})</th><th>Logika fuzzy (derajat keanggotaan)</th></tr></thead>
    <tbody>${baris}</tbody></table></div>
    <p class="catatan">Dengan logika fuzzy, perubahan kecil pada input hanya menghasilkan perubahan kecil pada penilaian.</p>`;
}

// ---------- Bagian 2: kutipan pakar tentang perbedaan persepsi ----------
export function renderKutipanPakar(wadah) {
  if (!wadah) return;
  const baris = KUTIPAN_SAMAR.map(
    (k) => `<li><b>${esc(k.pakar)}</b> (${esc(k.konteks)}): "${esc(k.kutipan)}"</li>`,
  ).join("");
  wadah.innerHTML = `<div class="kotak-info">
    <b>Bukti perbedaan persepsi langsung dari wawancara pakar (soal 5b):</b>
    <ul>${baris}</ul>
  </div>`;
}

// ---------- Bagian 5: sumber kepakaran ----------
export function renderSumberKepakaran(wadah) {
  if (!wadah) return;
  const barisProfil = PROFIL_PAKAR.map(
    (p) => `<tr>
      <td><b>${esc(p.nama)}</b><div class="catatan">${esc(p.media)} · ${esc(p.tanggal)}</div></td>
      <td>${esc(p.pengalaman)}</td>
      <td>${esc(p.pencapaian)}</td>
    </tr>`,
  ).join("");

  const barisRekap = REKAP_JAWABAN_PAKAR.map(
    (row) => `<tr>
      <td><b>${esc(row.pertanyaan)}</b></td>
      <td>${esc(row.jawaban.faris)}</td>
      <td>${esc(row.jawaban.william)}</td>
      <td>${esc(row.jawaban.kenneth)}</td>
      <td>${esc(row.jawaban.ida)}</td>
    </tr>`,
  ).join("");

  wadah.innerHTML = `
    <p>${esc(METODE_WAWANCARA)}</p>
    <h3>Profil 4 pakar</h3>
    <div class="tabel-wrap tabel-pakar"><table class="kecil">
      <thead><tr><th>Pakar &amp; Wawancara</th><th>Pengalaman</th><th>Pencapaian</th></tr></thead>
      <tbody class="bungkus-semua">${barisProfil}</tbody>
    </table></div>
    <h3>Rekap jawaban pakar</h3>
    <div class="tabel-wrap tabel-rekap"><table class="kecil">
      <thead><tr><th>Pertanyaan</th><th>Faris</th><th>William</th><th>Kenneth</th><th>Ida Putu</th></tr></thead>
      <tbody class="bungkus-semua">${barisRekap}</tbody>
    </table></div>`;
}

// ---------- Bagian 6: cara mengolah jawaban pakar ----------
export function renderOlahPakar(wadah) {
  if (!wadah) return;
  const langkah = LANGKAH_OLAH_PAKAR.map(
    (l) => `<li><b>${esc(l.judul)}.</b> ${esc(l.deskripsi)}</li>`,
  ).join("");

  const tabel = TABEL_OLAH_PAKAR.map((t) => {
    const baris = t.baris
      .map(
        (b) => `<tr>
          <td>${esc(b.batas)}</td>
          <td class="num">${esc(b.faris)}</td>
          <td class="num">${esc(b.william)}</td>
          <td class="num">${esc(b.kenneth)}</td>
          <td class="num">${esc(b.ida)}</td>
          <td class="num">${esc(b.rata)}</td>
          <td class="num kolom-dipakai"><b>${esc(b.dipakai)}</b></td>
        </tr>`,
      )
      .join("");
      return `<h3>${esc(t.variabel)}</h3>
      <div class="tabel-wrap tabel-batas"><table class="kecil">
        <thead><tr><th>Batas</th><th class="num">Faris</th><th class="num">William</th><th class="num">Kenneth</th><th class="num">Ida Putu</th><th class="num kolom-rata">Rata-rata</th><th class="num kolom-dipakai">Dipakai</th></tr></thead>
        <tbody>${baris}</tbody>
      </table></div>
      <p class="catatan">${esc(t.catatan)}</p>`;
  }).join("");

  wadah.innerHTML = `<ol>${langkah}</ol>${tabel}`;
}

// ---------- Bagian 7: variabel & himpunan ----------
const DASAR_PAKAR = {
  tps: "Rata-rata batas dari 4 pakar, area peralihan ±1 (±1 / ±2 / ±5%)",
  gerakan: "Rata-rata batas dari 4 pakar, area peralihan ±2 (±1 / ±2 / ±5%)",
  jeda: "Rata-rata batas dari 4 pakar, area peralihan ±5% (±1 / ±2 / ±5%)",
};

export function renderVariabel(wadah) {
  wadah.innerHTML = SEMUA_VAR.map(([k, v, jenis]) => {
    const baris = Object.entries(v.himpunan)
      .map(
        ([n, h]) => `<tr><td>${badge(n, h.warna)}</td><td class="mono">${h.param.join("</td><td class=\"mono\">")}</td>
          <td class="catatan">${bentuk(h.param)}</td></tr>`,
      )
      .join("");
    const legenda = Object.entries(v.himpunan)
      .map(([n, h]) => `<span class="leg" style="--c:${h.warna}">${esc(n)}</span>`)
      .join("");
    const dasar = DASAR_PAKAR[k] ?? v.dasar;
    return `<article class="var-card">
      <h3>${esc(v.label)} <span class="catatan">— ${esc(v.keterangan)}</span></h3>
      <dl class="var-info">
        <div><dt>Jenis</dt><dd>variabel ${jenis}</dd></div>
        <div><dt>Satuan</dt><dd>${esc(v.satuan)}</dd></div>
        <div><dt>Semesta</dt><dd>[${v.semesta.join(", ")}]</dd></div>
      </dl>
      <div class="legenda">${legenda}</div>
      <canvas class="grafik" data-var-statis="${k}" role="img" aria-label="Grafik himpunan fuzzy ${esc(v.label)}"></canvas>
      <div class="tabel-wrap"><table class="kecil">
        <thead><tr><th>Himpunan</th><th>a</th><th>b</th><th>c</th><th>d</th><th>Bentuk</th></tr></thead>
        <tbody>${baris}</tbody></table></div>
      <p class="dasar"><b>Dasar penentuan:</b> ${esc(dasar)}</p>
    </article>`;
  }).join("");
  gambarVariabel(wadah);
}

export function gambarVariabel(wadah) {
  const peta = Object.fromEntries(SEMUA_VAR.map(([k, v]) => [k, v]));
  wadah.querySelectorAll("canvas[data-var-statis]").forEach((cv) => {
    gambarKeanggotaan(cv, peta[cv.dataset.varStatis], null);
  });
}

// ---------- Bagian 5: sistem poin & tabel rule ----------
const POIN = (k, n) => VARIABEL_INPUT[k].himpunan[n].poin;

export function renderRule(wadahPoin, wadahTabel) {
  const barisPoin = ["tps", "gerakan", "jeda"]
    .map((k) => {
      const v = VARIABEL_INPUT[k];
      const isi = Object.entries(v.himpunan)
        .sort(([, a], [, b]) => a.poin - b.poin)
        .map(([n, h]) => `${badge(n, h.warna)} = ${h.poin}`)
        .join(" &nbsp; ");
      return `<tr><td>${esc(v.label)}</td><td>${isi}</td></tr>`;
    })
    .join("");
  const pemetaan = PEMETAAN_POIN.map(
    (p) => `${p.min}–${p.max} → ${badge(p.skor, VARIABEL_OUTPUT.skor.himpunan[p.skor].warna)}`,
  ).join(" &nbsp; ");
  const r14 = RULES.find((x) => x.no === 14);
  const r14Poin = r14 ? POIN("tps", r14.tps) + POIN("gerakan", r14.gerakan) + POIN("jeda", r14.jeda) : 0;
  const r14Teks = r14
    ? `Contoh: R14 = ${r14.tps} (${POIN("tps", r14.tps)}) + ${r14.gerakan} (${POIN("gerakan", r14.gerakan)}) + ${r14.jeda} (${POIN("jeda", r14.jeda)}) = ${r14Poin} → ${r14.skor}.`
    : "";
  wadahPoin.innerHTML = `<div class="tabel-wrap"><table class="kecil">
      <thead><tr><th>Variabel</th><th>Poin kualitas himpunan</th></tr></thead>
      <tbody>${barisPoin}<tr><td><b>Total poin</b></td><td>${pemetaan}</td></tr></tbody></table></div>
    <p class="catatan">${esc(r14Teks)}</p>`;

  renderMatriksRule(wadahTabel);
}

// Matriks 27 aturan: satu tabel per himpunan TPS (baris = gerakan, kolom = jeda)
function renderMatriksRule(wadah) {
  const urut = (k) =>
    Object.entries(VARIABEL_INPUT[k].himpunan)
      .sort(([, a], [, b]) => a.poin - b.poin)
      .map(([n]) => n);
  const [tpsUrut, gerUrut, jedaUrut] = ["tps", "gerakan", "jeda"].map(urut);

  wadah.innerHTML = tpsUrut
    .map((t) => {
      const kepala = jedaUrut.map((j) => `<th>${esc(j)}</th>`).join("");
      const baris = gerUrut
        .map((g) => {
          const sel = jedaUrut
            .map((j) => {
              const rl = RULES.find((x) => x.tps === t && x.gerakan === g && x.jeda === j);
              if (!rl) return `<td class="redup">–</td>`;
              const warna = VARIABEL_OUTPUT.skor.himpunan[rl.skor].warna;
              const total = POIN("tps", t) + POIN("gerakan", g) + POIN("jeda", j);
              return `<td class="sel-rule" style="--c:${warna}" title="R${rl.no}: JIKA TPS ${t} DAN gerakan ${g} DAN jeda ${j} MAKA ${rl.skor} (poin ${total})">
                <b>${esc(rl.skor)}</b><span>R${rl.no} · ${total} poin</span></td>`;
            })
            .join("");
          return `<tr><th scope="row">${esc(g)}</th>${sel}</tr>`;
        })
        .join("");
      return `<div class="matriks">
        <p class="matriks-judul">TPS ${badge(t, VARIABEL_INPUT.tps.himpunan[t].warna)}</p>
        <table class="kecil">
          <thead><tr><th class="sudut">Gerakan ↓ / Jeda →</th>${kepala}</tr></thead>
          <tbody>${baris}</tbody></table></div>`;
    })
    .join("");
}

// ---------- Bagian 7: aturan rekomendasi ----------
export function renderRekomendasi(wadah) {
  const grupNama = { kecepatan: "Kecepatan", efisiensi: "Efisiensi gerakan", jeda: "Jeda / lookahead" };
  let grupSebelum = null;
  const baris = ATURAN_REKOMENDASI.map((a) => {
    const v = VARIABEL_INPUT[a.variabel];
    const lanjut = a.grup === grupSebelum;
    grupSebelum = a.grup;
    const syarat = `${lanjut ? "selain itu, " : ""}μ ${esc(v.label)} ${badge(a.himpunan, v.himpunan[a.himpunan].warna)} ≥ ${AMBANG_REKOMENDASI}`;
    return `<tr><td>${lanjut ? "" : esc(grupNama[a.grup] ?? a.grup)}</td><td>${syarat}</td><td>${esc(a.teks)}</td></tr>`;
  }).join("");
  wadah.innerHTML = `<div class="tabel-wrap"><table class="kecil">
    <thead><tr><th>Kelompok</th><th>Syarat</th><th>Rekomendasi</th></tr></thead>
    <tbody class="bungkus-semua">${baris}
      <tr><td>—</td><td>tidak ada syarat yang terpenuhi</td><td>${esc(REKOMENDASI_SEIMBANG)}</td></tr>
    </tbody></table></div>`;
}

// ---------- Bagian 3: dari timestamp smart cube ke tiga input ----------
const CONTOH_TIMESTAMP = [0, 320, 640, 1900, 2200, 2480, 2800, 3900, 4150, 4400];

export function renderTimeline(wadahTimeline, wadahRumus) {
  const t = CONTOH_TIMESTAMP;
  const s = hitungStatistik(t);
  const total = t[t.length - 1] - t[0];

  // Batang waktu: tiap selisih antar-putaran jadi satu segmen; segmen > batas = jeda
  const segmen = t
    .slice(1)
    .map((ti, i) => {
      const d = ti - t[i];
      const jeda = d > BATAS_JEDA_MS;
      return `<div class="seg ${jeda ? "jeda" : ""}" style="flex:${d}" title="${d} ms${jeda ? " (jeda)" : ""}"><span>${d}</span></div>`;
    })
    .join("");
  wadahTimeline.innerHTML = `<div class="timeline" role="img"
      aria-label="Garis waktu ${t.length} putaran selama ${total} ms, selisih lebih dari ${BATAS_JEDA_MS} ms ditandai sebagai jeda">
      ${segmen}</div>
    <div class="timeline-legenda"><span class="leg-seg"></span> selisih ≤ ${BATAS_JEDA_MS} ms (memutar)
      <span class="leg-seg jeda"></span> selisih &gt; ${BATAS_JEDA_MS} ms (dihitung jeda) · angka = ms</div>
    <p class="catatan mono">timestamp (ms) = [${t.join(", ")}]</p>`;

  const jedaList = t
    .slice(1)
    .map((ti, i) => ti - t[i])
    .filter((d) => d > BATAS_JEDA_MS);
  wadahRumus.innerHTML = `<pre class="rumus">waktu   = (t_terakhir − t_pertama) / 1000 = (${t[t.length - 1]} − ${t[0]}) / 1000 = ${f(s.waktu, 2)} s
gerakan = jumlah timestamp = ${s.gerakan}
TPS     = gerakan / waktu = ${s.gerakan} / ${f(s.waktu, 2)} = ${f(s.tps, 2)} putaran/detik
jedaMs  = Σ selisih &gt; ${BATAS_JEDA_MS} ms = ${jedaList.join(" + ")} = ${s.jedaMs} ms
jeda    = jedaMs / (waktu × 1000) × 100 = ${s.jedaMs} / ${total} × 100 = ${f(s.jeda, 1)} %</pre>`;
}

// ---------- Bagian 10: referensi (format APA) ----------
function formatApa(it) {
  const url = it.url ? ` <a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.url)}</a>` : "";
  if (it.teksBebas) return `${esc(it.teksBebas)}${url}`;
  // Judul yang sudah diakhiri tanda tanya/seru tidak diberi titik lagi
  const judul = /[?!]$/.test(it.judul) ? esc(it.judul) : `${esc(it.judul)}.`;
  return `${esc(it.penulis)} (${esc(it.tahun)}). ${judul} <i>${esc(it.terbitan)}</i>${esc(it.detail ?? "")}.${url}`;
}

export function renderReferensi(wadah) {
  let no = 0;
  wadah.innerHTML = REFERENSI.map(
    (g) => `<h3>${esc(g.grup)}</h3>
      <ol class="referensi" start="${no + 1}">
        ${g.item
          .map((it) => {
            no++;
            const todo = it.todo ? `<span class="tanda-todo">TODO</span> ` : "";
            const catatan = it.catatan ? `<div class="catatan">${esc(it.catatan)}</div>` : "";
            return `<li class="${it.todo ? "todo" : ""}">${todo}${formatApa(it)}${catatan}</li>`;
          })
          .join("")}
      </ol>`,
  ).join("");
}

// ---------- Bagian 11: tim ----------
export function renderTim(wadah) {
  wadah.innerHTML = TIM.map(
    (a, i) => `<div class="tim-card">
      <span class="tim-avatar" aria-hidden="true">${i + 1}</span>
      <b>${esc(a.nama)}</b>
      <span class="mono">${esc(a.nim)}</span>
      <span class="catatan">${esc(a.peran)}</span>
    </div>`,
  ).join("");
}

export function renderValidasi(wadah) {
  const angka = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const persen = new Intl.NumberFormat("id-ID", { style: "percent", maximumFractionDigits: 3 });
  const baris = KASUS_UJI.map(({ nama, tps, gerakan, jeda, skor, manual }, i) => {
    const hasil = infer({ tps, gerakan, jeda });
    const aktif = hasil.rules.filter(({ alpha }) => alpha > 0).length;
    const galat = Math.abs(hasil.skor - skor) / skor;
    const judul = manual ? `Kasus ${manual} · ${nama}` : nama;
    return `<tr><th scope="row">${i + 1}. ${esc(judul)}</th>
      <td>${r(tps).replace(".", ",")} / ${gerakan} / ${jeda}%</td>
      <td>${angka.format(skor)}</td><td>${angka.format(hasil.skor)}</td>
      <td>${esc(hasil.kategori)}</td><td>${aktif}</td><td>${manual ? persen.format(galat) : "–"}</td></tr>`;
  }).join("");
  wadah.innerHTML = `<div class="tabel-wrap"><table class="kecil">
    <thead><tr><th scope="col">Skenario</th><th scope="col">TPS / Gerakan / Jeda</th>
      <th scope="col">Skor acuan</th><th scope="col">Skor program</th><th scope="col">Kategori</th>
      <th scope="col">Aturan aktif</th><th scope="col">Galat manual</th></tr></thead>
    <tbody>${baris}</tbody>
  </table></div>`;
}
