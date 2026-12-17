// depolama.js — localStorage'a okuma ve yazma

export function temayiOku() {
    return localStorage.getItem("tema");
}

export function temayiKaydet(tema) {
    localStorage.setItem("tema", tema);
}

export function sepetiOku() {
    const metin = localStorage.getItem("sepet");
    if (metin === null) {
        return [];
    }
    return JSON.parse(metin);
}

export function sepetiKaydet(sepet) {
    localStorage.setItem("sepet", JSON.stringify(sepet));
}


export function filtreyiOku() {
    const filtre = localStorage.getItem("filtre");
    if (filtre === null) {
        return "tumu";
    }
    return filtre;
}

export function filtreyiKaydet(filtre) {
    localStorage.setItem("filtre", filtre);
}


export function talepleriOku() {
    const metin = localStorage.getItem("talepler");
    if (metin === null) {
        return [];
    }
    return JSON.parse(metin);
}

export function talepleriKaydet(talepler) {
    localStorage.setItem("talepler", JSON.stringify(talepler));
}
