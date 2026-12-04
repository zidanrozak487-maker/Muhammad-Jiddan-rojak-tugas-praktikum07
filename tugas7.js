const inputNama = document.getElementById("nama");
const inputNilai = document.getElementById("nilai");
const btnProses = document.getElementById("btnProses");
const btnReset = document.getElementById("btnReset");
const boxHasil = document.getElementById("boxHasil");
const ikonStatus = document.getElementById("ikonStatus");
const labelStatus = document.getElementById("labelStatus");
const elemenHasil = document.getElementById("hasil");
const progressBar = document.getElementById("progressBar");

// Function dengan parameter dan return sesuai ketentuan program
function cekKelulusan(nilai) {
  if (nilai >= 60) {
    return "Lulus";
  } else {
    return "Tidak Lulus";
  }
}

function tampilkanKartuHasil(teksUtama, tag, ikon, kelasStatus, persentaseNilai) {
  boxHasil.className = "hasil-box " + kelasStatus;
  ikonStatus.textContent = ikon;
  labelStatus.textContent = tag;
  elemenHasil.textContent = teksUtama;

  // Reset lalu animasikan progress bar
  progressBar.style.width = "0%";
  setTimeout(() => {
    progressBar.style.width = persentaseNilai + "%";
  }, 50);
}

function prosesPenilaian() {
  const nama = inputNama.value.trim();
  const nilaiStr = inputNilai.value.trim();
  const nilai = Number(nilaiStr);

  // Validasi 1: Nama tidak boleh kosong
  if (nama === "") {
    tampilkanKartuHasil(
      "Nama wajib diisi",
      "Peringatan Input",
      "⚠️",
      "status-error",
      0
    );
    inputNama.focus();
    return;
  }

  // Validasi 2: Nilai wajib diisi dan berada pada rentang 0–100
  if (nilaiStr === "" || isNaN(nilai) || nilai < 0 || nilai > 100) {
    tampilkanKartuHasil(
      "Nilai harus 0–100",
      "Validasi Gagal",
      "⚠️",
      "status-error",
      0
    );
    inputNilai.focus();
    return;
  }

  // Memanggil function berparameter & return
  const status = cekKelulusan(nilai);
  const isLulus = status === "Lulus";

  tampilkanKartuHasil(
    `${nama} — ${nilai} — ${status}`,
    isLulus ? "Kompeten" : "Perlu Perbaikan",
    isLulus ? "✅" : "❌",
    isLulus ? "status-lulus" : "status-tidak-lulus",
    nilai
  );
}

function resetForm() {
  inputNama.value = "";
  inputNilai.value = "";
  boxHasil.className = "hasil-box hidden";
  inputNama.focus();
}

btnProses.addEventListener("click", prosesPenilaian);
btnReset.addEventListener("click", resetForm);