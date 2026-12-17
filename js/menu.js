// menu.js — menü sayfasının giriş dosyası

import { kimlikYazdir, ortakIslemler, sepetAdediniGoster } from "./ortak.js";
import { menu } from "./menuVerisi.js";
import { sepetiOku, sepetiKaydet, filtreyiOku, filtreyiKaydet } from "./depolama.js";
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar, sepetToplami } from "./sepet.js";
import { kartlariCiz, ozetiYaz, sepetiCiz } from "./menuEkrani.js";

kimlikYazdir();
ortakIslemler();

// ===== 1. Sayfadaki öğeler =====
const urunListesi = document.querySelector(".urun-listesi");
const menuOzeti = document.querySelector(".menu-ozeti");
const filtreButonlari = document.querySelectorAll(".filtre-butonu");
const vejetaryenButonu = document.querySelector(".vejetaryen-butonu");
const aramaKutusu = document.querySelector(".arama-kutusu");
const sepetListesi = document.querySelector(".sepet-listesi");
const sepetUyari = document.querySelector(".sepet-uyari");
const sepetToplamYazisi = document.querySelector(".sepet-toplam");
const bosaltButonu = document.querySelector(".sepeti-bosalt");

// ===== 2. Durum =====
let sepet = sepetiOku();
let kategori = filtreyiOku();
let sadeceVejetaryen = false;
let arama = "";

// ===== 3. Kategori + vejetaryen + arama birlikte =====
function urunleriSuz() {
    const aranan = arama.trim().toLocaleLowerCase("tr");

    return menu.filter((urun) => {
        const kategoriUygun = kategori === "tumu" || urun.kategori === kategori;
        const vejetaryenUygun = !sadeceVejetaryen || urun.vejetaryen;
        const aramaUygun =
            urun.ad.toLocaleLowerCase("tr").includes(aranan) ||
            urun.aciklama.toLocaleLowerCase("tr").includes(aranan);
        return kategoriUygun && vejetaryenUygun && aramaUygun;
    });
}

// ===== 4. Ekranı çiz =====
function menuyuCiz() {
    const gosterilecekler = urunleriSuz();
    kartlariCiz(urunListesi, gosterilecekler);
    ozetiYaz(menuOzeti, gosterilecekler);

    for (const buton of filtreButonlari) {
        buton.classList.toggle("secili", buton.dataset.kategori === kategori);
    }
    vejetaryenButonu.classList.toggle("secili", sadeceVejetaryen);
}

function sepetBolumunuCiz() {
    sepetiCiz(sepetListesi, sepetToplamYazisi, sepet, menu, sepetToplami(sepet, menu));
    sepetAdediniGoster();
}

// Sepeti değiştirmenin tek yolu
function sepetiGuncelle(yeniSepet) {
    if (yeniSepet === sepet) {
        sepetUyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
        return;
    }
    sepetUyari.textContent = "";
    sepet = yeniSepet;
    sepetiKaydet(sepet);
    sepetBolumunuCiz();
}

// ===== 5. Olaylar =====
for (const buton of filtreButonlari) {
    buton.addEventListener("click", () => {
        kategori = buton.dataset.kategori;
        filtreyiKaydet(kategori);
        menuyuCiz();
    });
}

vejetaryenButonu.addEventListener("click", () => {
    sadeceVejetaryen = !sadeceVejetaryen;
    menuyuCiz();
});

aramaKutusu.addEventListener("input", () => {
    arama = aramaKutusu.value;
    menuyuCiz();
});

urunListesi.addEventListener("click", (olay) => {
    if (olay.target.classList.contains("sepete-ekle")) {
        const id = Number(olay.target.dataset.id);
        sepetiGuncelle(sepeteEkle(sepet, id));
    }
});

sepetListesi.addEventListener("click", (olay) => {
    const islem = olay.target.dataset.islem;
    const id = Number(olay.target.dataset.id);

    if (islem === "artir") {
        sepetiGuncelle(adetArtir(sepet, id));
    } else if (islem === "azalt") {
        sepetiGuncelle(adetAzalt(sepet, id));
    } else if (islem === "cikar") {
        sepetiGuncelle(urunuCikar(sepet, id));
    }
});

bosaltButonu.addEventListener("click", () => {
    sepetiGuncelle([]);
});

// ===== 6. Başlangıç =====
menuyuCiz();
sepetBolumunuCiz();
