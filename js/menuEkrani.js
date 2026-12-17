// menuEkrani.js — kartları, özeti ve sepeti sayfaya çizer

// Ürün kartlarını çiz
export function kartlariCiz(liste, urunler) {
    liste.textContent = "";

    if (urunler.length === 0) {
        const mesaj = document.createElement("p");
        mesaj.textContent = "Aradığınız özelliklerde ürün bulunamadı.";
        liste.append(mesaj);
        return;
    }

    for (const urun of urunler) {
        const kart = document.createElement("article");
        kart.classList.add("kart", "urun-karti");

        if (urun.yeni) {
            const yeniEtiket = document.createElement("span");
            yeniEtiket.classList.add("yeni-etiketi");
            yeniEtiket.textContent = "Yeni";
            kart.append(yeniEtiket);
        }

        const resim = document.createElement("img");
        resim.src = urun.gorsel;
        resim.alt = urun.ad;

        const baslik = document.createElement("h3");
        baslik.textContent = urun.ad;

        const aciklama = document.createElement("p");
        aciklama.textContent = urun.aciklama;

        const fiyat = document.createElement("p");
        fiyat.classList.add("fiyat");
        fiyat.textContent = `${urun.fiyat} TL`;

        kart.append(resim, baslik, aciklama, fiyat);

        if (urun.vejetaryen) {
            const vejEtiket = document.createElement("span");
            vejEtiket.classList.add("vejetaryen-etiketi");
            vejEtiket.textContent = "Vejetaryen";
            kart.append(vejEtiket);
        }

        const buton = document.createElement("button");
        buton.type = "button";
        buton.classList.add("buton", "sepete-ekle");
        buton.dataset.id = urun.id;
        buton.textContent = "Sepete ekle";
        kart.append(buton);

        liste.append(kart);
    }
}

// Özet satırı: "7 ürün gösteriliyor · En uygun: ..."
export function ozetiYaz(ozet, urunler) {
    if (urunler.length === 0) {
        ozet.textContent = "0 ürün gösteriliyor";
        return;
    }

    let enUygun = urunler[0];
    for (const urun of urunler) {
        if (urun.fiyat < enUygun.fiyat) {
            enUygun = urun;
        }
    }
    ozet.textContent = `${urunler.length} ürün gösteriliyor · En uygun: ${enUygun.ad} (${enUygun.fiyat} TL)`;
}

// Sepeti çiz
export function sepetiCiz(sepetListesi, toplamYazisi, sepet, menu, toplam) {
    sepetListesi.textContent = "";

    if (sepet.length === 0) {
        const bos = document.createElement("li");
        bos.textContent = "Sepetiniz boş.";
        sepetListesi.append(bos);
        toplamYazisi.textContent = "";
        return;
    }

    for (const satir of sepet) {
        const urun = menu.find((u) => u.id === satir.id);

        const madde = document.createElement("li");
        madde.classList.add("sepet-satiri");

        const ad = document.createElement("span");
        ad.classList.add("sepet-urun-adi");
        ad.textContent = urun.ad;

        const eksi = document.createElement("button");
        eksi.type = "button";
        eksi.classList.add("kucuk-buton");
        eksi.dataset.islem = "azalt";
        eksi.dataset.id = urun.id;
        eksi.textContent = "−";

        const adet = document.createElement("span");
        adet.textContent = satir.adet;

        const arti = document.createElement("button");
        arti.type = "button";
        arti.classList.add("kucuk-buton");
        arti.dataset.islem = "artir";
        arti.dataset.id = urun.id;
        arti.textContent = "+";

        const satirToplami = document.createElement("span");
        satirToplami.textContent = `${urun.fiyat * satir.adet} TL`;

        const cikar = document.createElement("button");
        cikar.type = "button";
        cikar.classList.add("kucuk-buton");
        cikar.dataset.islem = "cikar";
        cikar.dataset.id = urun.id;
        cikar.textContent = "Çıkar";

        madde.append(ad, eksi, adet, arti, satirToplami, cikar);
        sepetListesi.append(madde);
    }

    toplamYazisi.textContent = `Toplam: ${toplam.adet} ürün · ${toplam.tutar} TL`;
}
