// Poetry library for /off-the-clock/poetry. Add a ghazal by copying one entry.
// urdu and roman hold the lines in order; every two lines make one sher.

export type Ghazal = {
  poet: string;
  poetUr: string;
  radeef: string;
  radeefUr: string;
  qafia: string;
  source: { label: string; href: string };
  urdu: string[];
  roman: string[];
};

export const ghazals: Ghazal[] = [
  {
    poet: "Ahmad Faraz",
    poetUr: "احمد فراز",
    radeef: "jaaega",
    radeefUr: "جائے گا",
    qafia: "-ar (guzar, dar, utar, dhar, mar)",
    source: { label: "Rekhta", href: "https://www.rekhta.org/ghazals/aankh-se-duur-na-ho-dil-se-utar-jaaegaa-ahmad-faraz-ghazals" },
    urdu: [
      "آنکھ سے دور نہ ہو دل سے اتر جائے گا",
      "وقت کا کیا ہے گزرتا ہے گزر جائے گا",
      "اتنا مانوس نہ ہو خلوتِ غم سے اپنی",
      "تو کبھی خود کو بھی دیکھے گا تو ڈر جائے گا",
      "ڈوبتے ڈوبتے کشتی کو اچھالا دے دوں",
      "میں نہیں کوئی تو ساحل پہ اتر جائے گا",
      "زندگی تیری عطا ہے تو یہ جانے والا",
      "تیری بخشش تری دہلیز پہ دھر جائے گا",
      "ضبط لازم ہے مگر دکھ ہے قیامت کا 'فراز'",
      "ظالم اب کے بھی نہ روئے گا تو مر جائے گا",
    ],
    roman: [
      "aankh se duur na ho dil se utar jaaega",
      "vaqt ka kya hai guzarta hai guzar jaaega",
      "itna maanus na ho khalvat-e-gham se apni",
      "tu kabhi khud ko bhi dekhega to dar jaaega",
      "doobte doobte kashti ko uchhaala de duun",
      "main nahin koi to saahil pe utar jaaega",
      "zindagi teri ata hai to ye jaane vaala",
      "teri bakhshish tiri dahliz pe dhar jaaega",
      "zabt laazim hai magar dukh hai qayamat ka 'faraz'",
      "zaalim ab ke bhi na roega to mar jaaega",
    ],
  },
];

// Makes spellings comparable: "jaey ga", "jaaega", "jayega" and "جاۓ گا" all fold to one form.
// ponytail: crude phonetic fold (every vowel run becomes "a"), so a few loose matches slip in; swap for a real transliterator if the library grows large.
export function fold(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640\u200c\u200d]/g, "") // harakat, tatweel, joiners
    .replace(/[يىےۓئ]/g, "ی")
    .replace(/[ھۂة]/g, "ہ")
    .replace(/ك/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/w/g, "v")
    .replace(/q/g, "k")
    .replace(/[^a-z\u0600-\u06ff]/g, "")
    .replace(/ی+/g, "ی")
    .replace(/[aeiouy]+/g, "a")
    .replace(/([a-z])\1+/g, "$1");
}
