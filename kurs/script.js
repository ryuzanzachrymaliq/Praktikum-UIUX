const inp_valas = document.getElementById("valas");
const inp_nilai = document.getElementById("nilai");
const inp_rupiah = document.getElementById("rupiah");

const kurs = {
    "usd": 16689,
    "sgd": 12879,
    "myr": 4059,
    "jpy": 107,
    "eur": 19431,
    "sar": 4448
};

function hitung_kurs() {
    const nilai = Number(inp_nilai.value);
    const valas = inp_valas.value;

    if (!nilai) {
        inp_rupiah.value = "";
        return;
    }

    const rupiah = nilai * kurs[valas];
    inp_rupiah.value = rupiah.toLocaleString("id-ID");
}

inp_valas.addEventListener("change", hitung_kurs);
inp_nilai.addEventListener("input", hitung_kurs);
