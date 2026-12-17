// ortak.js — bütün sayfalarda ortak olan işler

import { temayiOku, temayiKaydet, sepetiOku } from "./depolama.js";

// 1. Kimlik satırı
export function kimlikYazdir() {
    console.log("BPR103 Ödev 1 | Dariya Akhmetkaliyeva | 260053039");
}

// 2. Tema
function temayiBaslat() {
    const temaButonu = document.querySelector(".tema-butonu");

    if (temayiOku() === "koyu") {
        document.body.classList.add("koyu");
        temaButonu.textContent = "Açık tema";
    }

    temaButonu.addEventListener("click", () => {
        document.body.classList.toggle("koyu");
        if (document.body.classList.contains("koyu")) {
            temaButonu.textContent = "Açık tema";
            temayiKaydet("koyu");
        } else {
            temaButonu.textContent = "Koyu tema";
            temayiKaydet("acik");
        }
    });
}

// 3. Telefon menüsü
function menuyuBaslat() {
    const menuButonu = document.querySelector(".menu-butonu");
    const gezinme = document.querySelector(".gezinme");

    menuButonu.addEventListener("click", () => {
        gezinme.classList.toggle("acik");
    });
}

// 4. Menü (3) — sepetteki ürün sayısı
export function sepetAdediniGoster() {
    const sepet = sepetiOku();
    let toplam = 0;
    for (const satir of sepet) {
        toplam = toplam + satir.adet;
    }
    document.querySelector(".sepet-adedi").textContent = toplam;
}

// Her sayfa bunu çağırır
export function ortakIslemler() {
    temayiBaslat();
    menuyuBaslat();
    sepetAdediniGoster();
}
