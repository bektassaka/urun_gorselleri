import { ReelProps, Scene } from "./Reel";

const j = (s: string) => s + ".jpg";

const CELENK = [
  "zencefilli-kurabiye-yilbasi-kapi-susu", "kardan-adamli-yilbasi-kapi-susu", "noel-baba-ren-geyikli-kapi-susu",
  "kalp-hos-geldiniz-yilbasi-kapi-susu", "kizilgerdan-kuslu-yilbasi-kapi-susu", "mutlu-yillar-2027-kapi-susu",
  "baykuslu-lacivert-kis-kapi-susu", "seker-temali-pastel-yilbasi-kapi-susu", "penguen-kutup-ayisi-kis-kapi-susu",
  "uyuyan-tilki-kis-kapi-susu", "noel-sapkali-hilal-ay-kapi-susu", "corapli-yilbasi-kapi-susu",
  "hediye-kutulu-yilbasi-kapi-susu", "kar-taneli-mavi-kis-kapi-susu", "karli-kulube-yilbasi-kapi-susu",
  "mumlu-yilbasi-kapi-susu", "noel-baba-cuceli-yilbasi-kapi-susu", "cam-agaci-seklinde-yilbasi-kapi-susu",
  "hasir-gorunumlu-ekose-fiyonklu-kapi-susu", "yildizli-yesil-mini-yilbasi-kapi-susu", "yildiz-2027-yilbasi-kapi-susu",
];

export const REELS: Record<string, ReelProps> = {
  // 25 Aralık · Son sipariş uyarısı
  "25-aralik-son-siparis": {
    scenes: [
      ...CELENK.slice(0, 6).map((c, i): Scene => ({ img: j(c), text: "Yılbaşına yetişmesi için *son sipariş: 27 Aralık*", dur: i === 0 ? 2.8 : 1.2 })),
      { img: j("baykuslu-lacivert-kis-kapi-susu"), text: "Son kargo *29 Aralık*.", dur: 2.4 },
      { img: j("penguen-kutup-ayisi-kis-kapi-susu"), text: "Her biri *750 ₺*, 20×20 cm.", dur: 2.4 },
      { img: j("kalp-hos-geldiniz-yilbasi-kapi-susu"), text: "Tasarım ve 3D modelleme *bizim*.", dur: 2.4 },
    ],
    endImg: j("zencefilli-kurabiye-yilbasi-kapi-susu"),
    cta: { kicker: "Sipariş için DM'den", word: "SİPARİŞ", sub: "yaz" },
  },

  // 29 Aralık · Hızlı koleksiyon geçişi
  "29-aralik-koleksiyon": {
    scenes: [
      ...CELENK.map((c, i): Scene => ({
        img: j(c),
        text: "Bütün kapı çelengi koleksiyonu, *hepsi kendi tasarımımız*",
        dur: i === 0 ? 2.6 : 0.75,
        num: String(i + 1),
      })),
      { img: j("kar-taneli-mavi-kis-kapi-susu"), text: "Kış çelengi yılbaşından sonra da *kapında kalır*.", dur: 2.6 },
    ],
    endImg: j("kar-taneli-mavi-kis-kapi-susu"),
    cta: { kicker: "Sipariş için DM'den", word: "ÇELENK", sub: "yaz" },
  },

  // 31 Aralık · Teşekkür + yeni yıl
  "31-aralik-2027": {
    scenes: [
      { img: j("mutlu-yillar-2027-kapi-susu"), text: "2027'ye *kapınızda* girin.", dur: 3.0 },
      { img: j("yildiz-2027-yilbasi-kapi-susu"), text: "Bu yıl kapısını bize açan herkese *teşekkürler*.", dur: 3.2 },
      { img: j("kalp-hos-geldiniz-yilbasi-kapi-susu"), text: "Yeni yılda da *kendi tasarımlarımızla* buradayız.", dur: 3.0 },
    ],
    endImg: j("mutlu-yillar-2027-kapi-susu"),
    cta: { kicker: "Mutlu yıllar", word: "2027", sub: "3DBoyuthane ailesinden" },
  },
};
