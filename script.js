function ubahTema() {
    document.body.classList.toggle("dark-mode");
}
const menuLinks = document.querySelectorAll("nav ul li a");
menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        menuLinks.forEach(function(item) {
           item.classList.remove("active");
        });
        this.classList.add("active");
    });
});

const tombolAtas = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        tombolAtas.style.display = "block";
    } else {
        tombolAtas.style.display = "none";
    }
});

function kembaliKeAtas() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


const bagianWebsite = document.querySelectorAll(
    ".about, .skills, .projects, .contact"
);

// Menyiapkan animasi
bagianWebsite.forEach(function(bagian) {
    bagian.classList.add("reveal");
});

// Menjalankan animasi saat scroll
function jalankanAnimasi() {
    bagianWebsite.forEach(function(bagian) {
        const posisi = bagian.getBoundingClientRect().top;

        if (posisi < window.innerHeight - 100) {
            bagian.classList.add("active");
        }
    });
}

window.addEventListener("scroll", jalankanAnimasi);

// Periksa posisi saat halaman pertama kali dibuka
jalankanAnimasi();

const tahunSekarang = new Date().getFullYear();
document.getElementById("tahun").textContent = tahunSekarang;