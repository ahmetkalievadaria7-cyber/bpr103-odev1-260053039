// menuVerisi.js — kafenin menüsü

export const menu = [
    // ---------- Kahve ----------
    { id: 1, ad: "Espresso", kategori: "kahve", fiyat: 70, aciklama: "Yoğun ve aromatik, tek shot İtalyan kahvesi.", gorsel: "img/menu/espresso.jpg", vejetaryen: true, yeni: false },
    { id: 2, ad: "Americano", kategori: "kahve", fiyat: 85, aciklama: "Sıcak suyla yumuşatılmış espresso.", gorsel: "img/menu/americano.jpg", vejetaryen: true, yeni: false },
    { id: 3, ad: "Karamelli flat white", kategori: "kahve", fiyat: 115, aciklama: "Kadifemsi süt köpüğü ve karamel sosu.", gorsel: "img/menu/karamelli-flat-white.jpg", vejetaryen: true, yeni: false },
    { id: 4, ad: "Vanilyalı cappuccino", kategori: "kahve", fiyat: 110, aciklama: "Bol köpüklü cappuccino ve vanilya şurubu.", gorsel: "img/menu/vanilyali-cappuccino.jpg", vejetaryen: true, yeni: false },
    { id: 5, ad: "Lavantalı latte", kategori: "kahve", fiyat: 120, aciklama: "Lavanta şurubuyla hafif çiçeksi bir latte.", gorsel: "img/menu/lavantali-latte.jpg", vejetaryen: true, yeni: true },
    { id: 6, ad: "Akçaağaç şuruplu ice latte", kategori: "kahve", fiyat: 125, aciklama: "Buzlu süt, espresso ve akçaağaç şurubu.", gorsel: "img/menu/ice-latte.jpg", vejetaryen: true, yeni: false },

    // ---------- Çay ----------
    { id: 7, ad: "Narenciye ve nane çayı", kategori: "cay", fiyat: 80, aciklama: "Portakal dilimleri ve taze nane ile.", gorsel: "img/menu/narenciye-nane-cayi.jpg", vejetaryen: true, yeni: false },
    { id: 8, ad: "Kakuleli ballı baharat çayı", kategori: "cay", fiyat: 90, aciklama: "Tarçın, kakule ve bal ile ısıtan bir çay.", gorsel: "img/menu/baharat-cayi.jpg", vejetaryen: true, yeni: false },
    { id: 9, ad: "Limonlu papatya çayı", kategori: "cay", fiyat: 80, aciklama: "Papatya, limon ve melisa ile sakinleştirici.", gorsel: "img/menu/papatya-cayi.jpg", vejetaryen: true, yeni: false },

    // ---------- Tatlı ----------
    { id: 10, ad: "Fıstık kremalı kruvasan", kategori: "tatli", fiyat: 140, aciklama: "Tereyağlı kruvasan, bol fıstık kreması.", gorsel: "img/menu/fistikli-kruvasan.jpg", vejetaryen: true, yeni: true },
    { id: 11, ad: "Tuzlu karamelli cheesecake", kategori: "tatli", fiyat: 150, aciklama: "Kremalı cheesecake ve tuzlu karamel sos.", gorsel: "img/menu/cheesecake.jpg", vejetaryen: true, yeni: false },
    { id: 12, ad: "Bitter çikolatalı tart", kategori: "tatli", fiyat: 135, aciklama: "Çıtır hamur ve yoğun bitter çikolata.", gorsel: "img/menu/cikolatali-tart.jpg", vejetaryen: true, yeni: false },
    { id: 13, ad: "Limonlu tart", kategori: "tatli", fiyat: 130, aciklama: "Ferah limon kreması ve kıyır hamur.", gorsel: "img/menu/limonlu-tart.jpg", vejetaryen: true, yeni: false },
    { id: 14, ad: "Baharatlı havuçlu kek", kategori: "tatli", fiyat: 125, aciklama: "Ceviz, tarçın ve krem peynir kreması.", gorsel: "img/menu/havuclu-kek.jpg", vejetaryen: true, yeni: false },
    { id: 15, ad: "Klasik tiramisu", kategori: "tatli", fiyat: 145, aciklama: "Kahveli kedi dili, mascarpone ve kakao.", gorsel: "img/menu/tiramisu.jpg", vejetaryen: true, yeni: false },

    // ---------- Atıştırmalık ----------
    { id: 16, ad: "Jambonlu peynirli kruvasan", kategori: "atistirmalik", fiyat: 160, aciklama: "Sıcak kruvasan, jambon ve eriyen peynir.", gorsel: "img/menu/jambonlu-kruvasan.jpg", vejetaryen: false, yeni: false },
    { id: 17, ad: "Tavuklu pestolu sandviç", kategori: "atistirmalik", fiyat: 175, aciklama: "Izgara tavuk, pesto ve roka.", gorsel: "img/menu/tavuklu-sandvic.jpg", vejetaryen: false, yeni: false },
    { id: 18, ad: "Pastırmalı ıspanaklı kiş", kategori: "atistirmalik", fiyat: 155, aciklama: "Yumurtalı tart, pastırma ve ıspanak.", gorsel: "img/menu/kis.jpg", vejetaryen: false, yeni: false },
    { id: 19, ad: "Somonlu bagel", kategori: "atistirmalik", fiyat: 190, aciklama: "Füme somon, krem peynir ve dereotu.", gorsel: "img/menu/somonlu-bagel.jpg", vejetaryen: false, yeni: false }
];
