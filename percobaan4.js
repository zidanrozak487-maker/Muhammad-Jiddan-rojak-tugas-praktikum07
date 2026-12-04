const inputNama = document.querySelector("#nama");
const pesan = document.querySelector("#pesan");

function tampilkanSapaan() {
  const nama = inputNama.value.trim();
  pesan.textContent = nama === "" ?
    "Silakan isi nama." : "Halo, " + nama + "!";
}

inputNama.addEventListener("input", tampilkanSapaan);