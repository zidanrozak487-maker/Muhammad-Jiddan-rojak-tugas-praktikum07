function ubahTampilan() {
  const judul = document.getElementById("judul");
  judul.textContent = "Belajar DOM JavaScript";
  judul.style.color = "blue";
}

document.getElementById("btnUbah")
  .addEventListener("click", ubahTampilan);