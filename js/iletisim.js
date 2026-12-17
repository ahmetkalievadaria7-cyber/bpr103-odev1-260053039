// iletisim.js — masa ayırtma formu

import { kimlikYazdir, ortakIslemler } from "./ortak.js";
import { talepleriOku, talepleriKaydet } from "./depolama.js";

kimlikYazdir();
ortakIslemler();

// ===== 1. Sayfadaki öğeler =====
const form = document.querySelector(".rezervasyon-formu");
const hataListesi = document.querySelector(".hata-listesi");
const onayMesaji = document.querySelector(".onay-mesaji");
const talepListesi = document.querySelector(".talep-listesi");
const notSayaci = document.querySelector(".not-sayaci");

const adSoyadKutusu = document.getElementById("ad-soyad");
const epostaKutusu = document.getElementById("eposta");
const tarihKutusu = document.getElementById("tarih");
const kisiKutusu = document.getElementById("kisi-sayisi");
const notKutusu = document.getElementById("not");
const onayKutusu = document.getElementById("onay");

let talepler = talepleriOku();

// ===== 2. Not sayacı: 37 / 200 =====
function sayaciGuncelle() {
    const uzunluk = notKutusu.value.length;
    notSayaci.textContent = `${uzunluk} / 200`;
    notSayaci.classList.toggle("hatali", uzunluk > 200);
}

notKutusu.addEventListener("input", sayaciGuncelle);

// ===== 3. Son taleplerim (en fazla 5) =====
function talepleriCiz() {
    talepListesi.textContent = "";

    if (talepler.length === 0) {
        const bos = document.createElement("li");
        bos.textContent = "Henüz bir talebiniz yok.";
        talepListesi.append(bos);
        return;
    }

    for (let i = 0; i < talepler.length && i < 5; i++) {
        const talep = talepler[i];

        const madde = document.createElement("li");
        madde.classList.add("talep");

        const bilgi = document.createElement("p");
        bilgi.textContent = `${talep.tarih} · ${talep.kisiSayisi} kişi · ${talep.adSoyad}`;
        madde.append(bilgi);

        if (talep.not !== "") {
            const notYazisi = document.createElement("p");
            notYazisi.textContent = `Not: ${talep.not}`;
            madde.append(notYazisi);
        }

        const iptalButonu = document.createElement("button");
        iptalButonu.type = "button";
        iptalButonu.classList.add("kucuk-buton");
        iptalButonu.textContent = "İptal et";
        iptalButonu.addEventListener("click", () => {
            talepler = talepler.filter((t) => t.id !== talep.id);
            talepleriKaydet(talepler);
            talepleriCiz();
        });
        madde.append(iptalButonu);

        talepListesi.append(madde);
    }
}

// ===== 4. Form gönderilince =====
form.addEventListener("submit", (olay) => {
    olay.preventDefault();

    const adSoyad = adSoyadKutusu.value.trim();
    const eposta = epostaKutusu.value.trim();
    const tarih = tarihKutusu.value.trim();
    const kisiSayisi = Number(kisiKutusu.value.trim());
    const not = notKutusu.value.trim();
    const bugun = new Date().toLocaleDateString("en-CA");

    // Eski kırmızı kenarlıkları temizle
    const alanlar = [adSoyadKutusu, epostaKutusu, tarihKutusu, kisiKutusu, notKutusu, onayKutusu];
    for (const alan of alanlar) {
        alan.classList.remove("hatali");
    }

    // Bütün kurallar tek seferde
    const hatalar = [];

    if (adSoyad.length < 5 || !adSoyad.includes(" ")) {
        hatalar.push("Ad soyad en az 5 karakter olmalı ve arada boşluk olmalı.");
        adSoyadKutusu.classList.add("hatali");
    }
    if (!eposta.includes("@") || !eposta.includes(".")) {
        hatalar.push("E-posta adresinde @ ve . olmalı.");
        epostaKutusu.classList.add("hatali");
    }
    if (tarih === "" || tarih < bugun) {
        hatalar.push("Tarih boş olamaz ve bugünden önce olamaz.");
        tarihKutusu.classList.add("hatali");
    }
    if (!Number.isInteger(kisiSayisi) || kisiSayisi < 1 || kisiSayisi > 12) {
        hatalar.push("Kişi sayısı 1 ile 12 arasında bir tam sayı olmalı.");
        kisiKutusu.classList.add("hatali");
    }
    if (not.length > 200) {
        hatalar.push("Not en fazla 200 karakter olabilir.");
        notKutusu.classList.add("hatali");
    }
    if (!onayKutusu.checked) {
        hatalar.push("Onay kutusunu işaretlemelisiniz.");
        onayKutusu.classList.add("hatali");
    }

    // Hata listesini çiz
    hataListesi.textContent = "";
    for (const hata of hatalar) {
        const madde = document.createElement("li");
        madde.textContent = hata;
        hataListesi.append(madde);
    }

    if (hatalar.length > 0) {
        onayMesaji.textContent = "";
        return;
    }

    // Hata yok: talebi kaydet
    const yeniTalep = { id: Date.now(), adSoyad, eposta, tarih, kisiSayisi, not };
    talepler = [yeniTalep, ...talepler];
    talepleriKaydet(talepler);
    talepleriCiz();

    onayMesaji.textContent = `Sayın ${adSoyad}, ${tarih} tarihi için ${kisiSayisi} kişilik masa talebiniz alındı.`;

    // Formu temizle
    adSoyadKutusu.value = "";
    epostaKutusu.value = "";
    tarihKutusu.value = "";
    kisiKutusu.value = "";
    notKutusu.value = "";
    onayKutusu.checked = false;
    sayaciGuncelle();
});

// ===== 5. Başlangıç =====
talepleriCiz();
