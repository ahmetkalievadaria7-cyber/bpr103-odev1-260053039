// sepet.js — sepet işlemleri (sayfaya dokunmaz)

export const EN_FAZLA_ADET = 10;

// Sepete ekle: ürün yoksa yeni satır, varsa adedi 1 artır
export function sepeteEkle(sepet, id) {
    const satir = sepet.find((s) => s.id === id);

    if (satir === undefined) {
        return [...sepet, { id: id, adet: 1 }];
    }
    if (satir.adet >= EN_FAZLA_ADET) {
        return sepet;
    }
    return sepet.map((s) => s.id === id ? { ...s, adet: s.adet + 1 } : s);
}

// + butonu
export function adetArtir(sepet, id) {
    const satir = sepet.find((s) => s.id === id);
    if (satir.adet >= EN_FAZLA_ADET) {
        return sepet;
    }
    return sepet.map((s) => s.id === id ? { ...s, adet: s.adet + 1 } : s);
}

// − butonu: adet 1 ise ürün sepetten çıkar
export function adetAzalt(sepet, id) {
    const satir = sepet.find((s) => s.id === id);
    if (satir.adet === 1) {
        return urunuCikar(sepet, id);
    }
    return sepet.map((s) => s.id === id ? { ...s, adet: s.adet - 1 } : s);
}

// Çıkar butonu
export function urunuCikar(sepet, id) {
    return sepet.filter((s) => s.id !== id);
}

// Toplam adet ve toplam tutar
export function sepetToplami(sepet, menu) {
    let adet = 0;
    let tutar = 0;
    for (const satir of sepet) {
        const urun = menu.find((u) => u.id === satir.id);
        adet = adet + satir.adet;
        tutar = tutar + urun.fiyat * satir.adet;
    }
    return { adet: adet, tutar: tutar };
}
