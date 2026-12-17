// anasayfa.js — ana sayfanın JavaScript'i

import { kimlikYazdir, ortakIslemler } from "./ortak.js";
import { menu } from "./menuVerisi.js";

kimlikYazdir();
ortakIslemler();

// ===== 1. Açık mıyız? =====
const ACILIS_SAATI = 8;
const KAPANIS_SAATI = 23;

const rozet = document.querySelector(".rozet");
const saat = new Date().getHours();

if (saat >= ACILIS_SAATI && saat < KAPANIS_SAATI) {
    rozet.textContent = "Şu an açığız";
    rozet.classList.add("rozet-acik");
} else {
    rozet.textContent = `Şu an kapalıyız · 0${ACILIS_SAATI}.00'de açılıyoruz`;
    rozet.classList.add("rozet-kapali");
}

// ===== 2. Günün önerisi =====
const oneriKutusu = document.querySelector(".gunun-onerisi");
const baskaOnerButonu = document.querySelector(".baska-oner");
let eskiSira = -1;

function oneriGoster() {
    let sira = Math.floor(Math.random() * menu.length);
    while (sira === eskiSira) {
        sira = Math.floor(Math.random() * menu.length);
    }
    eskiSira = sira;
    const urun = menu[sira];

    oneriKutusu.textContent = "";

    const kart = document.createElement("article");
    kart.classList.add("kart", "oneri-karti");

    const resim = document.createElement("img");
    resim.src = urun.gorsel;
    resim.alt = urun.ad;

    const yazilar = document.createElement("div");
    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;
    const aciklama = document.createElement("p");
    aciklama.textContent = urun.aciklama;
    const fiyat = document.createElement("p");
    fiyat.classList.add("fiyat");
    fiyat.textContent = `${urun.fiyat} TL`;

    yazilar.append(baslik, aciklama, fiyat);
    kart.append(resim, yazilar);
    oneriKutusu.append(kart);
}

baskaOnerButonu.addEventListener("click", oneriGoster);
oneriGoster();

// ===== 3. Öne çıkanlar (yeni ürünler) =====
const oneCikanlar = document.querySelector(".one-cikanlar");
const yeniUrunler = menu.filter((urun) => urun.yeni === true);

for (const urun of yeniUrunler) {
    const kart = document.createElement("article");
    kart.classList.add("kart", "kucuk-kart");

    const resim = document.createElement("img");
    resim.src = urun.gorsel;
    resim.alt = urun.ad;

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;

    const fiyat = document.createElement("p");
    fiyat.classList.add("fiyat");
    fiyat.textContent = `${urun.fiyat} TL`;

    kart.append(resim, baslik, fiyat);
    oneCikanlar.append(kart);
}
