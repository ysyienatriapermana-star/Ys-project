// =====================================
// DATA AWAL GAME
// =====================================

let saldo = 100000;
let harga = 50000;
let diamond = 100;
let jumlahKlik = 0;
let poinSpin = 0;
let karakterTerpilih = "";
let tutorialSelesai = false;
let iklanDibukaUntukKlaimSaldo = false;

const biayaSpin = 100;
const saldoMaksimum = 10000000;
const hadiahIklanSaldo = 100000;
const topUpMinimum = 10000;
const topUpMaksimum = 10000000;
const LINK_IKLAN = "https://asiaso.org/4/a693dc87f2e99abb5a54850a99364eb0";

let sedangSpin = false;
let totalRotasiRoda = 0;

const hadiahRoda = [
    { label: "5 DM", jenis: "dm", nilai: 5, peluang: 24.725 },
    { label: "10 DM", jenis: "dm", nilai: 10, peluang: 24.725 },
    { label: "15 DM", jenis: "dm", nilai: 15, peluang: 24.725 },
    { label: "500 DM", jenis: "dm", nilai: 500, peluang: 0.1 },
    { label: "30 DM", jenis: "dm", nilai: 30, peluang: 24.725 },
    { label: "100 DM", jenis: "dm", nilai: 100, peluang: 1 }
];

// Koordinat tombol klik memakai persentase dari ukuran foto asli.
// Sesuaikan left/top bila posisi tompel pada file foto berbeda.
const daftarKarakter = {
    Aisyah: {
        nama: "Aisyah",
        gambar: "Aisyah.png",
        tompel: { left: 47.0, top: 27.0 }
    },
    Aulia: {
        nama: "Aulia",
        gambar: "Aulia.png",
        tompel: { left: 47.0, top: 27.0  }
    },
    Zahra: {
        nama: "Zahra",
        gambar: "Zahra.png",
        tompel: { left: 62.0, top: 58.0        }
    },
    Khodijah: {
        nama: "Khodijah",
        gambar: "Khodijah.png",
        tompel: { left: 51.0, top: 24.0 }
    }
};


// =====================================
// DATA QUEST
// =====================================

const daftarQuest = [
    { nama: "Misi Tutorial: Klik Tompel 1×", klik: 1, hadiah: 10, isTutorial: true },
    { klik: 5, hadiah: 5 },
    { klik: 10, hadiah: 10 },
    { klik: 15, hadiah: 15 },
    { klik: 20, hadiah: 20 },
    { klik: 25, hadiah: 25 },
    { klik: 50, hadiah: 50 },
    { klik: 100, hadiah: 100 },
    { klik: 150, hadiah: 150 },
    { klik: 200, hadiah: 200 },
    { klik: 250, hadiah: 250 },
    { klik: 500, hadiah: 500 },
    { klik: 1000, hadiah: 1000 }
].map(q => ({
    ...q,
    selesai: false,
    diklaim: false,
    youtubeDibuka: false
}));

let tanggalQuestTerakhir = "";
let checkInTerakhir = "";
let hariCheckIn = 0;
const kelipatanCheckIn = 5;


// =====================================
// PILIH KARAKTER
// =====================================

function pilihKarakter(nama) {
    const data = daftarKarakter[nama];
    if (!data) {
        console.warn("Karakter tidak ditemukan:", nama);
        return;
    }

    karakterTerpilih = nama;
    terapkanKarakter();
    simpanData();

    const layarPilih = document.getElementById("layar-pilih-karakter");
    const wadahGame = document.getElementById("wadah-game");
    if (layarPilih) layarPilih.style.display = "none";
    if (wadahGame) wadahGame.style.display = "block";

    bukaHalaman("main");
}

function bukaPilihKarakter() {
    const wadahGame = document.getElementById("wadah-game");
    const layarPilih = document.getElementById("layar-pilih-karakter");
    if (wadahGame) wadahGame.style.display = "none";
    if (layarPilih) layarPilih.style.display = "flex";
}

function terapkanKarakter() {
    const data = daftarKarakter[karakterTerpilih];
    if (!data) return;

    const judul = document.getElementById("judul-karakter");
    const foto = document.getElementById("foto-karakter-aktif");
    const areaKlik = document.getElementById("area-tompel");

    if (judul) judul.textContent = data.nama;

    if (foto) {
        foto.onerror = () => {
            console.error("Foto karakter tidak ditemukan:", data.gambar);
        };
        foto.src = data.gambar;
        foto.alt = `Karakter ${data.nama}`;
    }

    // Posisi tombol selalu diperbarui saat karakter berganti.
    if (areaKlik && data.tompel) {
        areaKlik.style.left = `${data.tompel.left}%`;
        areaKlik.style.top = `${data.tompel.top}%`;
        areaKlik.setAttribute("aria-label", `Klik tompel karakter ${data.nama}`);
        areaKlik.title = `Klik tompel ${data.nama}`;
    }

    updateTampilanTutorial();
}


// =====================================
// NAVIGASI TAB
// =====================================

function bukaHalaman(nama) {
    const halaman = {
        main: "halaman-main",
        spin: "halaman-spin",
        reward: "halaman-reward"
    };

    const tab = {
        main: "tab-main",
        spin: "tab-spin",
        reward: "tab-reward"
    };

    Object.keys(halaman).forEach(k => {
        document.getElementById(halaman[k]).style.display = "none";
        document.getElementById(tab[k]).classList.remove("active");
    });

    document.getElementById(halaman[nama]).style.display = "block";
    document.getElementById(tab[nama]).classList.add("active");

    if (nama === "spin") updateTampilanPoin();

    if (nama === "reward") {
        tampilkanCheckIn();
        tampilkanQuest();
    }
}


// =====================================
// TANGGAL
// =====================================

function formatTanggal(date) {
    const tahun = date.getFullYear();
    const bulan = String(date.getMonth() + 1).padStart(2, "0");
    const hari = String(date.getDate()).padStart(2, "0");

    return `${tahun}-${bulan}-${hari}`;
}

function tanggalHariIni() {
    return formatTanggal(new Date());
}

function tanggalKemarin() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return formatTanggal(d);
}


// =====================================
// SAVE DATA
// =====================================

function kunciSlotAktif() {
    if (!window.isSecureContext && location.hostname !== "localhost") {
        window.location.replace("login.html");
        throw new Error("Koneksi HTTPS diperlukan untuk membuka game.");
    }

    let sesi;
    try {
        sesi = JSON.parse(localStorage.getItem("gameKlikTompelSession") || "null");
    } catch (error) {
        sesi = null;
    }

    if (
        !sesi ||
        typeof sesi.username !== "string" ||
        !/^[a-z0-9_-]{3,24}$/.test(sesi.username) ||
        typeof sesi.uid !== "string" ||
        !/^[A-Za-z0-9_-]{20,128}$/.test(sesi.uid) ||
        !Number.isInteger(sesi.slot) ||
        sesi.slot < 0 || sesi.slot > 2
    ) {
        window.location.replace("login.html");
        throw new Error("Sesi login tidak valid. Silakan login kembali.");
    }

    return `gameKlikTompel:${sesi.username}:slot${sesi.slot + 1}`;
}

function simpanData() {
    let key;
    try {
        key = kunciSlotAktif();
    } catch (error) {
        return;
    }

    const data = {
        saldo,
        diamond,
        jumlahKlik,
        poinSpin,
        karakterTerpilih,
        tutorialSelesai,
        iklanDibukaUntukKlaimSaldo,
        daftarQuest,
        tanggalQuestTerakhir,
        checkInTerakhir,
        hariCheckIn
    };

    localStorage.setItem(key, JSON.stringify(data));

    if (typeof window.saveGameCloud === "function") {
        window.saveGameCloud(data).catch(error => {
            console.error("Gagal menyimpan data ke Firebase:", error);
            peringatan("Data gagal disimpan ke database. Periksa koneksi dan aturan Firebase, lalu coba lagi.");
        });
    }
}

function loadData() {
    let data;
    try {
        const key = kunciSlotAktif();
        data = localStorage.getItem(key);
    } catch (error) {
        return false;
    }

    if (!data) {
        tanggalQuestTerakhir = tanggalHariIni();
        return true;
    }

    try {
        const simpan = JSON.parse(data);

        saldo = Number.isFinite(simpan.saldo)
            ? Math.min(Math.max(simpan.saldo, 0), saldoMaksimum)
            : 100000;
        diamond = Number.isFinite(simpan.diamond) ? simpan.diamond : 100;
        jumlahKlik = Number.isFinite(simpan.jumlahKlik) ? simpan.jumlahKlik : 0;
        poinSpin = Number.isFinite(simpan.poinSpin) ? simpan.poinSpin : 0;

        karakterTerpilih = simpan.karakterTerpilih || "";
        tutorialSelesai = simpan.tutorialSelesai === true;
        iklanDibukaUntukKlaimSaldo = simpan.iklanDibukaUntukKlaimSaldo === true;

        checkInTerakhir = simpan.checkInTerakhir || "";
        hariCheckIn = Number.isFinite(simpan.hariCheckIn) ? simpan.hariCheckIn : 0;
        tanggalQuestTerakhir = simpan.tanggalQuestTerakhir || tanggalHariIni();

        if (Array.isArray(simpan.daftarQuest)) {
            daftarQuest.forEach((quest, i) => {
                const lama = simpan.daftarQuest[i];
                if (!lama) return;

                quest.selesai = lama.selesai === true;
                quest.diklaim = typeof lama.diklaim === "boolean"
                    ? lama.diklaim
                    : quest.selesai;
                quest.youtubeDibuka = lama.youtubeDibuka === true;
            });
        }
        return true;
    } catch (error) {
        return false;
    }
}

// =====================================
// TAMPILAN SALDO DAN DM
// =====================================

function duit() {
    document.getElementById("uang").innerText =
        "RP : " + saldo.toLocaleString("id-ID");
}

function dM() {
    document.getElementById("dm").innerText = "DM : " + diamond;
}

function updateTampilanKlik() {
    const el = document.getElementById("tampil-klik");
    if (el) el.innerText = jumlahKlik;
}


// =====================================
// MODAL PERINGATAN
// =====================================

function pasangIklanModal(modalId) {
    const iklan = document.getElementById("modal-ad-slot");
    const anchor = document.querySelector(`#${modalId} .modal-ad-anchor`);
    anchor.appendChild(iklan);

    if (!document.getElementById("script-modal-ad")) {
        const script = document.createElement("script");
        script.id = "script-modal-ad";
        script.async = true;
        script.setAttribute("fetchpriority", "high");
        script.setAttribute("data-cfasync", "false");
        script.src = "https://brijmohan.org/21/6795b339316940cd1f4a48dd2807e1a0";
        script.addEventListener("error", () => {
            console.error("Gagal memuat iklan modal.");
            script.remove();
        }, { once: true });
        document.body.appendChild(script);
    }
}

function peringatan(pesan) {
    document.getElementById("modal-topup").style.display = "none";
    pasangIklanModal("peringatan");
    document.querySelector("#peringatan .teks").innerText = pesan;
    document.getElementById("peringatan").style.display = "block";
}

function hide() {
    document.getElementById("peringatan").style.display = "none";
}

function modal() {
    pasangIklanModal("modal-topup");
    document.getElementById("modal-topup").style.display = "block";
}

function tutup() {
    document.getElementById("modal-topup").style.display = "none";
}


// =====================================
// TUTORIAL
// =====================================

function updateTampilanTutorial() {
    const tombol = document.getElementById("area-tompel");
    const teks = document.querySelector("#halaman-main .petunjuk-klik");

    if (!tombol) return;

    if (!tutorialSelesai) {
        tombol.classList.add("tutorial-aktif");

        if (teks) {
            teks.innerHTML =
                '<span class="material-icons">help_outline</span> <b>Tutorial:</b> Klik lingkaran di pipinya!';
        }
    } else {
        tombol.classList.remove("tutorial-aktif");

        if (teks) {
            teks.innerHTML =
                '<span class="material-icons">touch_app</span> Sentuh / klik tepat pada tompel di pipinya! (+1 Poin/klik)';
        }
    }
}


// =====================================
// SISTEM POIN SPIN
// =====================================

function updateTampilanPoin() {
    const header = document.getElementById("poin-header");
    const main = document.getElementById("tampil-poin-main");
    const spin = document.getElementById("tampil-poin-spin");
    const badge = document.getElementById("status-siap-spin");
    const bar = document.getElementById("bar-poin-spin");
    const tombol = document.getElementById("tombol-spin");

    if (header) header.innerText = "Poin : " + poinSpin;
    if (main) main.innerText = poinSpin;
    if (spin) spin.innerText = poinSpin;

    if (bar) {
        bar.style.width =
            Math.min(poinSpin / biayaSpin * 100, 100) + "%";
    }

    if (poinSpin >= biayaSpin) {
        if (badge) {
            badge.className = "badge-poin-siap";
            badge.innerText =
                `Siap Spin (${Math.floor(poinSpin / biayaSpin)}×)`;
        }

        if (tombol && !sedangSpin) tombol.disabled = false;

    } else {
        if (badge) {
            badge.className = "badge-poin-kurang";
            badge.innerText =
                `Kurang ${biayaSpin - poinSpin} Poin`;
        }

        if (tombol) tombol.disabled = true;
    }
}


// =====================================
// PUTAR SPIN
// =====================================

function putarSpin() {
    if (sedangSpin) return;

    if (poinSpin < biayaSpin) {
        peringatan("Poin belum cukup untuk memutar spin!");
        return;
    }

    poinSpin -= biayaSpin;
    sedangSpin = true;

    updateTampilanPoin();
    simpanData();

    const tombol = document.getElementById("tombol-spin");
    if (tombol) tombol.disabled = true;

    const undian = Math.random() * 100;
    let batasPeluang = 0;
    const index = hadiahRoda.findIndex(hadiah => {
        batasPeluang += hadiah.peluang;
        return undian < batasPeluang;
    });
    const hadiah = hadiahRoda[index === -1 ? hadiahRoda.length - 1 : index];

    const indexRoda = hadiahRoda.indexOf(hadiah);
    const sudutSegmen = indexRoda * 60 + 30;
    const target = (360 - sudutSegmen) % 360;

    const putaranEkstra = 5 * 360;
    const sisa = totalRotasiRoda % 360;
    const selisih = (target - sisa + 360) % 360;

    totalRotasiRoda += putaranEkstra + selisih;

    const roda = document.getElementById("roda-spin");

    if (roda) {
        roda.style.transform = `rotate(${totalRotasiRoda}deg)`;
    }

    setTimeout(() => {
        sedangSpin = false;

        diamond += hadiah.nilai;

        dM();
        updateTampilanPoin();
        simpanData();

        peringatan(
            `Selamat! Kamu mendapatkan ${hadiah.label} dari Spin!`
        );

    }, 3600);
}


// =====================================
// KLIK TOMPEL
// =====================================

function interaksi() {
    cekResetHarian();

    if (saldo <= 0) {
        peringatan("Saldo tidak mencukupi!");
        return;
    }

    transaksi();

    if (saldo < harga) {
        peringatan("Saldo tidak mencukupi!");
        return;
    }

    saldo -= harga;
    jumlahKlik++;
    poinSpin++;

    if (!tutorialSelesai) {
        tutorialSelesai = true;
        updateTampilanTutorial();
    }

    duit();
    updateTampilanKlik();
    updateTampilanPoin();

    periksaQuest();
    simpanData();
}

function transaksi() {
    if (saldo >= 1000000) harga = 500000;
    else if (saldo >= 100000) harga = 50000;
    else if (saldo >= 10000) harga = 5000;
    else harga = saldo;
}


// =====================================
// QUEST DAN HADIAH YOUTUBE
// =====================================

function periksaQuest() {
    daftarQuest.forEach(quest => {
        if (jumlahKlik >= quest.klik && !quest.selesai) {
            quest.selesai = true;

            peringatan(
                `Quest ${quest.klik} klik selesai! silahkan ambil di tab reward untuk klaim hadiah ${quest.hadiah} DM.`
            );
        }
    });

    tampilkanQuest();
    simpanData();
}

function tampilkanKlaimSaldoIklan() {
    const status = document.getElementById("status-iklan-saldo");
    const tombolBuka = document.getElementById("tombol-buka-iklan-saldo");
    const tombolKlaim = document.getElementById("tombol-klaim-saldo");

    if (!status || !tombolBuka || !tombolKlaim) return;

    status.innerText = iklanDibukaUntukKlaimSaldo
        ? "Link iklan sudah dibuka. Tekan Klaim Sekarang untuk menerima saldo."
        : "Tekan Klaim untuk membuka link iklan terlebih dahulu.";
    tombolBuka.style.display = iklanDibukaUntukKlaimSaldo ? "none" : "flex";
    tombolKlaim.style.display = iklanDibukaUntukKlaimSaldo ? "block" : "none";
}

function bukaIklanKlaimSaldo() {
    window.open(LINK_IKLAN, "_blank", "noopener,noreferrer");
    iklanDibukaUntukKlaimSaldo = true;
    simpanData();
    tampilkanKlaimSaldoIklan();
}

function klaimSaldoIklan() {
    if (!iklanDibukaUntukKlaimSaldo) {
        peringatan("Buka link iklan terlebih dahulu sebelum mengklaim saldo.");
        return;
    }

    if (saldo + hadiahIklanSaldo > saldoMaksimum) {
        peringatan(
            `Saldo maksimal RP ${saldoMaksimum.toLocaleString("id-ID")}. Kurangi saldo terlebih dahulu sebelum mengklaim hadiah.`
        );
        return;
    }

    saldo += hadiahIklanSaldo;
    iklanDibukaUntukKlaimSaldo = false;

    duit();
    simpanData();
    tampilkanKlaimSaldoIklan();
    peringatan("Berhasil klaim saldo Rp100.000!");
}

function bukaYouTubeQuest(index) {
    const quest = daftarQuest[index];

    if (!quest || !quest.selesai || quest.diklaim) return;

    window.open(
        LINK_IKLAN,
        "_blank",
        "noopener,noreferrer"
    );

    quest.youtubeDibuka = true;

    simpanData();
    tampilkanQuest();
}

function klaimHadiahQuest(index) {
    const quest = daftarQuest[index];

    if (!quest || !quest.selesai || quest.diklaim) return;

    if (!quest.youtubeDibuka) {
        peringatan("Buka YouTube terlebih dahulu sebelum mengklaim hadiah.");
        return;
    }

    quest.diklaim = true;
    diamond += quest.hadiah;

    dM();
    simpanData();
    tampilkanQuest();

    peringatan(
        `Hadiah berhasil diklaim! Kamu mendapatkan ${quest.hadiah} DM.`
    );
}

function tampilkanQuest() {
    const wadah = document.getElementById("daftar-quest");
    if (!wadah) return;

    wadah.innerHTML = "";

    daftarQuest.forEach((quest, index) => {
        const item = document.createElement("div");
        item.className = "quest-item";

        const progress = Math.min(jumlahKlik, quest.klik);
        const persen = Math.min(progress / quest.klik * 100, 100);

        const judul = quest.nama || `Klik ${quest.klik}×`;

        let status = "Belum selesai";
        let tombol = "";

        if (quest.diklaim) {
            status = "Hadiah sudah diklaim";

        } else if (quest.selesai && quest.youtubeDibuka) {
            status = "Quest selesai.";

            tombol = `
                <button class="btn-klaim-quest"
                    onclick="klaimHadiahQuest(${index})">
                    Klaim Hadiah (+${quest.hadiah} DM)
                </button>
            `;

        } else if (quest.selesai) {
            status = "Quest selesai.";

            tombol = `
                <button class="btn-klaim-quest"
                    onclick="bukaYouTubeQuest(${index})">
                    Klaim Hadiah (+${quest.hadiah} DM)
                </button>
            `;
        }

        item.innerHTML = `
            <div class="quest-info">
                <b>${index + 1}. ${judul}</b>
                <span>💎 +${quest.hadiah} DM</span>
            </div>

            <div class="progress">
                <div class="progress-fill"
                    style="width:${persen}%">
                </div>
            </div>

            <small>${progress} / ${quest.klik}</small>

            <div class="quest-status">
                ${status}
            </div>

            ${tombol}

            ${
                quest.selesai && !quest.diklaim
                ? `<div class="teks-youtube-kembali">
                       </div>`
                : ""
            }
        `;

        wadah.appendChild(item);
    });
}


// =====================================
// RESET QUEST HARIAN
// =====================================

function cekResetHarian() {
    const hariIni = tanggalHariIni();

    if (tanggalQuestTerakhir !== hariIni) {
        tanggalQuestTerakhir = hariIni;
        jumlahKlik = 0;

        daftarQuest.forEach(quest => {
            if (!quest.isTutorial) {
                quest.selesai = false;
                quest.diklaim = false;
                quest.youtubeDibuka = false;
            }
        });

        updateTampilanKlik();
        tampilkanQuest();
        simpanData();
    }

    if (
        checkInTerakhir !== "" &&
        checkInTerakhir !== hariIni &&
        checkInTerakhir !== tanggalKemarin()
    ) {
        hariCheckIn = 0;
        simpanData();
    }
}


// =====================================
// COUNTDOWN RESET
// =====================================

function mulaiCountdown() {
    function updateTimer() {
        const sekarang = new Date();

        const tengahMalam = new Date(
            sekarang.getFullYear(),
            sekarang.getMonth(),
            sekarang.getDate() + 1,
            0, 0, 0
        );

        const selisih = tengahMalam - sekarang;

        if (tanggalQuestTerakhir !== tanggalHariIni()) {
            cekResetHarian();
            tampilkanCheckIn();
        }

        const jam = String(
            Math.floor(selisih / 3600000)
        ).padStart(2, "0");

        const menit = String(
            Math.floor((selisih / 60000) % 60)
        ).padStart(2, "0");

        const detik = String(
            Math.floor((selisih / 1000) % 60)
        ).padStart(2, "0");

        const el = document.getElementById("timer-reset");

        if (el) {
            el.innerText =
                `Reset dalam: ${jam}:${menit}:${detik}`;
        }
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}


// =====================================
// DAILY CHECK-IN
// =====================================

function checkIn() {
    cekResetHarian();

    const hariIni = tanggalHariIni();

    if (checkInTerakhir === hariIni) {
        peringatan("Kamu sudah check-in hari ini!");
        return;
    }

    if (checkInTerakhir === tanggalKemarin()) {
        hariCheckIn++;
    } else {
        hariCheckIn = 1;
    }

    const hadiah = hariCheckIn * kelipatanCheckIn;

    checkInTerakhir = hariIni;
    diamond += hadiah;

    dM();
    tampilkanCheckIn();
    simpanData();

    peringatan(
        `Check-in Hari ke-${hariCheckIn} berhasil! Kamu mendapatkan ${hadiah} DM!`
    );
}

function tampilkanCheckIn() {
    const status = document.getElementById("status-checkin");
    const tombol = document.getElementById("tombol-checkin");
    const progres = document.getElementById("progres-checkin");

    if (!status || !tombol || !progres) return;

    const sudah = checkInTerakhir === tanggalHariIni();

    const hariBerikutnya = sudah
        ? hariCheckIn + 1
        : (checkInTerakhir === tanggalKemarin()
            ? hariCheckIn + 1
            : 1);

    const hadiahBerikutnya = hariBerikutnya * kelipatanCheckIn;

    if (sudah) {
        status.innerText =
            `Check-in Hari ke-${hariCheckIn} selesai! Besok: +${hadiahBerikutnya} DM`;

        tombol.disabled = true;
        tombol.innerHTML =
            '<span class="material-icons">done_all</span> Sudah Check-in';

    } else {
        status.innerText =
            `Hari ke-${hariBerikutnya} siap diklaim (+${hadiahBerikutnya} DM)`;

        tombol.disabled = false;
        tombol.innerHTML =
            `<span class="material-icons">check_circle</span> Check-in (+${hadiahBerikutnya} DM)`;
    }

    progres.innerHTML = "";

    const mulai = hariCheckIn > 5 ? hariCheckIn - 2 : 1;

    for (let h = mulai; h < mulai + 7; h++) {
        const baris = document.createElement("div");
        baris.className = "item-checkin";

        const dm = h * kelipatanCheckIn;

        let ikon = "lock";

        if ((sudah || checkInTerakhir === tanggalKemarin()) && h <= hariCheckIn) {
            baris.classList.add("selesai");
            ikon = "check_circle";

        } else if (!sudah && h === hariBerikutnya) {
            baris.classList.add("siap");
            ikon = "redeem";
        }

        baris.innerHTML = `
            <div><b>${h}. Hari ke-${h}</b></div>
            <div>
                <b>+${dm} DM</b>
                <span class="material-icons">${ikon}</span>
            </div>
        `;

        progres.appendChild(baris);
    }
}


// =====================================
// TOP UP
// =====================================

function topUp(nominal) {
    if (
        !Number.isFinite(nominal) ||
        nominal < topUpMinimum ||
        nominal > topUpMaksimum ||
        nominal % 1000 !== 0
    ) {
        peringatan("Top up minimal RP 10.000 dan maksimal RP 10.000.000, dengan kelipatan RP 1.000.");
        return;
    }

    if (saldo + nominal > saldoMaksimum) {
        peringatan(
            `Saldo maksimal RP ${saldoMaksimum.toLocaleString("id-ID")}. Top up ini melebihi sisa kapasitas saldo.`
        );
        return;
    }

    const biayaDM = nominal / 1000;
    if (diamond < biayaDM) {
        peringatan(
            `Diamond tidak cukup! Butuh ${biayaDM} DM.`
        );
        return;
    }

    diamond -= biayaDM;
    saldo += nominal;

    duit();
    dM();
    tutup();
    simpanData();
}

function diamondBeli(nilai) {
    if (!Number.isFinite(nilai) || nilai <= 0) {
        peringatan("Jumlah Diamond tidak valid!");
        return;
    }

    if (diamond < nilai) {
        peringatan("Diamond tidak mencukupi!");
        return;
    }

    diamond -= nilai;
    dM();
    simpanData();
}


// =====================================
// RESET GAME
// =====================================

function bukaModalReset() {
    pasangIklanModal("modal-reset");
    document.getElementById("modal-reset").style.display = "block";
}

function tutupModalReset() {
    document.getElementById("modal-reset").style.display = "none";
}

function resetGame() {
    // Hanya hapus data pada slot yang sedang digunakan.
    try {
        localStorage.removeItem(kunciSlotAktif());
    } catch (error) {
        return;
    }

    saldo = 100000;
    harga = 50000;
    diamond = 100;
    jumlahKlik = 0;
    poinSpin = 0;

    karakterTerpilih = "";
    tutorialSelesai = false;
    sedangSpin = false;
    totalRotasiRoda = 0;

    checkInTerakhir = "";
    hariCheckIn = 0;
    tanggalQuestTerakhir = tanggalHariIni();

    daftarQuest.forEach(quest => {
        quest.selesai = false;
        quest.diklaim = false;
        quest.youtubeDibuka = false;
    });
    iklanDibukaUntukKlaimSaldo = false;

    duit();
    dM();
    updateTampilanKlik();
    updateTampilanPoin();
    updateTampilanTutorial();

    tampilkanQuest();
    tampilkanKlaimSaldoIklan();
    tampilkanCheckIn();
    simpanData();

    tutupModalReset();
    bukaPilihKarakter();

    peringatan("Semua data game berhasil di-reset ke awal!");
}


// =====================================
// MULAI GAME
// =====================================

if (loadData()) {
    cekResetHarian();

    duit();
    dM();
    updateTampilanKlik();
    updateTampilanPoin();
    updateTampilanTutorial();

    tampilkanQuest();
    tampilkanKlaimSaldoIklan();
    tampilkanCheckIn();
    mulaiCountdown();

    if (daftarKarakter[karakterTerpilih]) {
        terapkanKarakter();
        document.getElementById("layar-pilih-karakter").style.display = "none";
        document.getElementById("wadah-game").style.display = "block";
        bukaHalaman("main");
    } else {
        bukaPilihKarakter();
    }
}
