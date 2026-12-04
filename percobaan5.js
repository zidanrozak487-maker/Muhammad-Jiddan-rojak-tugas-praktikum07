const input = document.getElementById("nama");
const daftar = document.getElementById("daftar");

function tambahMahasiswa() {
  const nama = input.value.trim();
  if (nama === "") {
    alert("Nama wajib diisi!");
    return;
  }

  const item = document.createElement("li");
  item.appendChild(document.createTextNode(nama + " "));

  const tombolHapus = document.createElement("button");
  tombolHapus.textContent = "Hapus";
  tombolHapus.addEventListener("click", () => item.remove());

  item.appendChild(tombolHapus);
  daftar.appendChild(item);

  input.value = "";
  input.focus();
}

document.getElementById("tambah")
  .addEventListener("click", tambahMahasiswa);