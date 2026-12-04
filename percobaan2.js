function hitungLuas(panjang, lebar) {
  return panjang * lebar;
}

const luas = hitungLuas(8, 5);
document.getElementById("hasil").textContent =
  "Luas persegi panjang = " + luas;