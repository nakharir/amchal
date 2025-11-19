// script.js

document.addEventListener("DOMContentLoaded", () => {
  // ===================================
  // GLOBAL UTILITY & ELEMENTS
  // ===================================
  const sfxNgeselin = document.getElementById("sfxNgeselin");
  const btnKlikCepat = document.getElementById("btnKlikCepat");
  const timerDisplay = document.getElementById("timer");
  const fase1Message = document.getElementById("fase1Message");
  const sisaKesempatan = document.getElementById("sisaKesempatan");
  const btnBergerak = document.getElementById("btnBergerak");
  const fase2Area = document.querySelector(".fase2-area");
  const klikCounter = document.getElementById("klikCounter");
  const inputVerifikasi = document.getElementById("inputVerifikasi");
  const btnVerifikasiInput = document.getElementById("btnVerifikasiInput");
  const fase3Message = document.getElementById("fase3Message");
  const btnAmbilHadiah = document.getElementById("btnAmbilHadiah");
  const theReveal = document.getElementById("theReveal");

  let timerInterval;
  let kesempatan = 3;
  const targetTime = 1.0;
  const waktuMulai = 3.0;
  let klikTarget = 3;

  function gantiFase(faseLamaId, faseBaruId) {
    // Membersihkan semua efek global yang mungkin aktif
    document.body.classList.remove("flicker-active", "distort-active");
    document.body.style.overflow = "auto"; // Reset scroll

    // Menyembunyikan fase lama
    document.getElementById(faseLamaId).classList.remove("aktif");
    document.getElementById(faseLamaId).classList.add("tersembunyi");

    // Menghentikan audio
    if (sfxNgeselin) {
      sfxNgeselin.pause();
      sfxNgeselin.currentTime = 0;
      sfxNgeselin.muted = true; // Pastikan mute saat transisi
    }

    // Menampilkan fase baru
    document.getElementById(faseBaruId).classList.remove("tersembunyi");
    document.getElementById(faseBaruId).classList.add("aktif");
  }

  // ===================================
  // FASE 0: SETUP
  // ===================================
  document.getElementById("btnMulaiChallenge").addEventListener("click", () => {
    gantiFase("fase0", "fase1");
    mulaiFase1();

    // FIX AUDIO: Mencoba memutar audio secara MUTED saat interaksi pertama
    // Ini memberi izin kepada browser untuk memutar audio nanti di Fase 4.
    if (sfxNgeselin) {
      sfxNgeselin.muted = true;
      sfxNgeselin.loop = true;
      sfxNgeselin
        .play()
        .catch((e) => console.log("Audio diizinkan, sedang di-mute."));
    }
  });

  // ===================================
  // FASE 1: UJI KECEPATAN (THE HOOK)
  // ===================================

  function resetTimer() {
    clearInterval(timerInterval);
    let waktu = waktuMulai;
    timerDisplay.textContent = waktu.toFixed(2);
    btnKlikCepat.disabled = false;
    btnKlikCepat.textContent = "KLIK SINI SEBELUM WAKTUNYA HABIS!";

    timerInterval = setInterval(() => {
      waktu -= 0.01;
      timerDisplay.textContent = waktu.toFixed(2);

      if (waktu <= 0) {
        clearInterval(timerInterval);
        btnKlikCepat.disabled = true;
        fase1Message.textContent = "Gagal! Waktu habis. 😭";
        cekGagalFase1();
      }
    }, 10);
  }

  function cekGagalFase1() {
    kesempatan--;
    sisaKesempatan.textContent = kesempatan;
    if (kesempatan <= 0) {
      // Lolos secara paksa setelah 3x gagal (strategi sebenarnya)
      fase1Message.textContent =
        "Anda Lulus Tes Dasar! Sekarang, selesaikan Ujian Ketangkasan. (Meskipun Anda Gagal, Kami Tetap Menganggap Anda Berani!)";
      btnKlikCepat.disabled = true;
      setTimeout(() => gantiFase("fase1", "fase2"), 3500);
      setTimeout(() => mulaiFase2(), 3600);
    } else {
      // Ini adalah bagian ngeselin: hanya memuat ulang
      setTimeout(resetTimer, 1500);
    }
  }

  btnKlikCepat.addEventListener("click", () => {
    clearInterval(timerInterval);
    btnKlikCepat.disabled = true;

    const waktuSaatIni = parseFloat(timerDisplay.textContent);

    // Logika menang (hampir mustahil)
    if (waktuSaatIni >= 0.99 && waktuSaatIni <= 1.01) {
      fase1Message.textContent =
        "Luar Biasa! Tepat Sasaran! 🎯 Lanjut ke Ujian Ketangkasan.";
      setTimeout(() => gantiFase("fase1", "fase2"), 3000);
      setTimeout(() => mulaiFase2(), 3100);
    } else if (waktuSaatIni > 1.01) {
      fase1Message.textContent = `Terlalu cepat! Anda klik pada ${waktuSaatIni.toFixed(
        2
      )} detik. Coba lagi.`;
      cekGagalFase1();
    } else {
      fase1Message.textContent = "Terlalu lambat! Coba lagi. 🐌";
      cekGagalFase1();
    }
  });

  function mulaiFase1() {
    kesempatan = 3;
    sisaKesempatan.textContent = kesempatan;
    fase1Message.textContent = "";
    resetTimer();
  }

  // ===================================
  // FASE 2: TOMBOL BERGERAK (THE FRUSTRATION)
  // ===================================

  function gerakkanTombol() {
    const areaRect = fase2Area.getBoundingClientRect();
    const btnRect = btnBergerak.getBoundingClientRect();

    const maxX = areaRect.width - btnRect.width;
    const maxY = areaRect.height - btnRect.height;

    const randomX = Math.random() * (maxX * 0.8) + maxX * 0.1;
    const randomY = Math.random() * (maxY * 0.8) + maxY * 0.1;

    btnBergerak.style.left = `${randomX}px`;
    btnBergerak.style.top = `${randomY}px`;
  }

  function handleMouseMove(e) {
    const areaRect = fase2Area.getBoundingClientRect();
    const btnRect = btnBergerak.getBoundingClientRect();

    const cursorX = e.clientX - areaRect.left;
    const cursorY = e.clientY - areaRect.top;

    const btnCenterX =
      parseFloat(btnBergerak.style.left.replace("px", "")) + btnRect.width / 2;
    const btnCenterY =
      parseFloat(btnBergerak.style.top.replace("px", "")) + btnRect.height / 2;

    const jarak = Math.sqrt(
      Math.pow(cursorX - btnCenterX, 2) + Math.pow(cursorY - btnCenterY, 2)
    );

    const radiusNgeselin = 100;

    if (jarak < radiusNgeselin) {
      gerakkanTombol();
    }
  }

  btnBergerak.addEventListener("click", () => {
    klikTarget--;
    klikCounter.textContent = klikTarget;
    document.getElementById(
      "fase2Message"
    ).textContent = `Berhasil diklik! Sisa: ${klikTarget} 🎉`;
    if (klikTarget > 0) {
      gerakkanTombol();
    } else {
      // Berhasil: Transisi ke fase 3
      fase2Area.removeEventListener("mousemove", handleMouseMove);
      document.getElementById("fase2Message").textContent =
        "Hebat! Anda Lulus Ujian Ketangkasan! 🤸 Mempersiapkan Tes Kalibrasi...";
      btnBergerak.disabled = true;
      setTimeout(() => gantiFase("fase2", "fase3"), 3000);
      setTimeout(() => mulaiFase3(), 3100);
    }
  });

  function mulaiFase2() {
    klikTarget = 3;
    klikCounter.textContent = klikTarget;
    btnBergerak.disabled = false;
    document.getElementById("fase2Message").textContent = "";
    gerakkanTombol();
    fase2Area.addEventListener("mousemove", handleMouseMove);
  }

  // ===================================
  // FASE 3: SCROLL TERBALIK & INPUT ACAK
  // ===================================

  // Menggunakan passive: false agar preventDefault bekerja
  const handleScrollTerbalik = (e) => {
    if (document.getElementById("fase3").classList.contains("aktif")) {
      window.scrollBy(0, -e.deltaY);
      e.preventDefault();
    }
  };

  const handleInputAcak = (e) => {
    // Hanya memproses jika tombol yang ditekan adalah huruf atau angka
    if (e.key.length === 1 && /[a-zA-Z0-9]/.test(e.key)) {
      e.preventDefault(); // Mencegah karakter asli masuk

      // 50% kemungkinan menambahkan karakter acak alih-alih yang diketik
      if (Math.random() < 0.5) {
        const randomChar = String.fromCharCode(
          65 + Math.floor(Math.random() * 26)
        );
        inputVerifikasi.value += randomChar;
        fase3Message.textContent = "STOP! Karakter acak terdeteksi! 👻";
      } else {
        // Biarkan karakter yang diketik masuk
        inputVerifikasi.value += e.key;
        fase3Message.textContent = "Berhasil masuk! Ketik terus...";
      }
    }
  };

  btnVerifikasiInput.addEventListener("click", () => {
    if (inputVerifikasi.value.toUpperCase() === "87Q4K") {
      fase3Message.textContent = "Kode Benar! Hadiah Anda sedang dimuat... 💖";
      document.body.classList.remove("flicker-active");
      inputVerifikasi.removeEventListener("keydown", handleInputAcak);
      window.removeEventListener("wheel", handleScrollTerbalik, {
        passive: false,
      });

      setTimeout(() => gantiFase("fase3", "fase4"), 3000);
      setTimeout(() => mulaiFase4(), 3100);
    } else {
      fase3Message.textContent =
        "Kode Salah. Coba lagi, dan ingat: ada gangguan input! 😠";
    }
  });

  function mulaiFase3() {
    document.body.classList.add("flicker-active"); // Efek warna mengganggu
    inputVerifikasi.value = "";
    fase3Message.textContent = "";
    inputVerifikasi.disabled = true;
    btnVerifikasiInput.disabled = true;

    // Atur scroll terbalik
    window.addEventListener("wheel", handleScrollTerbalik, { passive: false });

    // Setelah 5 detik, aktifkan input
    setTimeout(() => {
      fase3Message.textContent =
        "Input Aktif. Masukkan kode 87Q4K dengan tepat. (Trik: Coba Copy-Paste!)";
      inputVerifikasi.disabled = false;
      btnVerifikasiInput.disabled = false;
      inputVerifikasi.focus();
      inputVerifikasi.addEventListener("keydown", handleInputAcak);
    }, 5000);
  }

  // ===================================
  // FASE 4: DISTORSI & SUARA (THE PAYOFF)
  // ===================================

  btnAmbilHadiah.addEventListener("click", () => {
    // Jebakan: Tombol tidak berfungsi, hanya menampilkan pesan error palsu
    document.getElementById("finalMessage").textContent =
      "ERROR 404: Hadiah hilang karena kalibrasi input Anda tidak sempurna. 💔";
    btnAmbilHadiah.disabled = true;
  });

  function mulaiFase4() {
    // Mengaktifkan efek distorsi visual dan shake
    document.body.classList.add("distort-active");
    document.body.style.overflow = "hidden"; // Kunci scroll

    // Mengaktifkan suara mengganggu
    if (sfxNgeselin) {
      sfxNgeselin.muted = false; // BATALKAN MUTE!
      sfxNgeselin.volume = 0.5;
      sfxNgeselin.play().catch((e) => console.error("Gagal memutar audio:", e));
    }

    // Tampilkan The Reveal setelah 10 detik (Auto-win)
    setTimeout(() => {
      // Bersihkan semua efek
      document.body.classList.remove("distort-active");
      document.body.style.overflow = "auto";
      if (sfxNgeselin) sfxNgeselin.pause();

      // Sembunyikan konten ngeselin, tampilkan reveal
      document.getElementById("finalHeader").style.display = "none";
      document.getElementById("finalMessage").style.display = "none";
      btnAmbilHadiah.style.display = "none";
      theReveal.classList.remove("tersembunyi");
    }, 10000); // 10 detik penuh kekesalan
  }
});
