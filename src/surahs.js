/**
 * Complete dataset of all 114 Surahs of the Noble Quran.
 * Includes standard transliteration, Arabic title, English meaning,
 * ayah count, starting Juz, revelation period, and a respectful
 * non-sacred mnemonic ("altered") for physical/unconcealed contexts.
 */
export const SURAHS = [
  { number: 1, standard: "Al-Fatihah", arabic: "الفاتحة", english: "The Opening", ayahs: 7, juz: 1, rev: "Meccan" },
  { number: 2, standard: "Al-Baqarah", arabic: "البقرة", english: "The Cow", ayahs: 286, juz: 1, rev: "Medinan" },
  { number: 3, standard: "Ali 'Imran", arabic: "آل عمران", english: "Family of Imran", ayahs: 200, juz: 3, rev: "Medinan", altered: "The Steadfast House", alteredArabic: "البيت الثابت", alterReason: "Honored family name" },
  { number: 4, standard: "An-Nisa", arabic: "النساء", english: "The Women", ayahs: 176, juz: 4, rev: "Medinan" },
  { number: 5, standard: "Al-Ma'idah", arabic: "المائدة", english: "The Table Spread", ayahs: 120, juz: 6, rev: "Medinan" },
  { number: 6, standard: "Al-An'am", arabic: "الأنعام", english: "The Cattle", ayahs: 165, juz: 7, rev: "Meccan" },
  { number: 7, standard: "Al-A'raf", arabic: "الأعراف", english: "The Heights", ayahs: 206, juz: 8, rev: "Meccan" },
  { number: 8, standard: "Al-Anfal", arabic: "الأنفال", english: "The Spoils of War", ayahs: 75, juz: 9, rev: "Medinan" },
  { number: 9, standard: "At-Tawbah", arabic: "التوبة", english: "The Repentance", ayahs: 129, juz: 10, rev: "Medinan" },
  { number: 10, standard: "Yunus", arabic: "يونس", english: "Jonah", ayahs: 109, juz: 11, rev: "Meccan", altered: "The Whale-Story", alteredArabic: "قصة الحوت", alterReason: "Prophet's name" },
  { number: 11, standard: "Hud", arabic: "هود", english: "Hud", ayahs: 123, juz: 11, rev: "Meccan", altered: "Ad-Narrative", alteredArabic: "قصة عاد", alterReason: "Prophet's name" },
  { number: 12, standard: "Yusuf", arabic: "يوسف", english: "Joseph", ayahs: 111, juz: 12, rev: "Meccan", altered: "The Dream-Story", alteredArabic: "قصة الرؤيا", alterReason: "Prophet's name" },
  { number: 13, standard: "Ar-Ra'd", arabic: "الرعد", english: "The Thunder", ayahs: 43, juz: 13, rev: "Medinan" },
  { number: 14, standard: "Ibrahim", arabic: "إبراهيم", english: "Abraham", ayahs: 52, juz: 13, rev: "Meccan", altered: "The Sanctuary-Prayer", alteredArabic: "دعاء البلد الحرام", alterReason: "Prophet's name" },
  { number: 15, standard: "Al-Hijr", arabic: "الحجر", english: "The Rocky Tract", ayahs: 99, juz: 14, rev: "Meccan" },
  { number: 16, standard: "An-Nahl", arabic: "النحل", english: "The Bee", ayahs: 128, juz: 14, rev: "Meccan" },
  { number: 17, standard: "Al-Isra", arabic: "الإسراء", english: "The Night Journey", ayahs: 111, juz: 15, rev: "Meccan" },
  { number: 18, standard: "Al-Kahf", arabic: "الكهف", english: "The Cave", ayahs: 110, juz: 15, rev: "Meccan" },
  { number: 19, standard: "Maryam", arabic: "مريم", english: "Mary", ayahs: 98, juz: 16, rev: "Meccan", altered: "The Palm-Narrative", alteredArabic: "قصة النخلة", alterReason: "Honored figure's name" },
  { number: 20, standard: "Taha", arabic: "طه", english: "Ta-Ha", ayahs: 135, juz: 16, rev: "Meccan", altered: "Sinai-Narrative", alteredArabic: "حديث سيناء", alterReason: "Title associated with Prophet ﷺ" },
  { number: 21, standard: "Al-Anbiya", arabic: "الأنبياء", english: "The Prophets", ayahs: 112, juz: 17, rev: "Meccan" },
  { number: 22, standard: "Al-Hajj", arabic: "الحج", english: "The Pilgrimage", ayahs: 78, juz: 17, rev: "Medinan" },
  { number: 23, standard: "Al-Mu'minun", arabic: "المؤمنون", english: "The Believers", ayahs: 118, juz: 18, rev: "Meccan" },
  { number: 24, standard: "An-Nur", arabic: "النور", english: "The Light", ayahs: 64, juz: 18, rev: "Medinan", altered: "The Lamp-Parable", alteredArabic: "مثل المصباح", alterReason: "Divine Name (An-Nur)" },
  { number: 25, standard: "Al-Furqan", arabic: "الفرقان", english: "The Criterion", ayahs: 77, juz: 18, rev: "Meccan" },
  { number: 26, standard: "Ash-Shu'ara", arabic: "الشعراء", english: "The Poets", ayahs: 227, juz: 19, rev: "Meccan" },
  { number: 27, standard: "An-Naml", arabic: "النمل", english: "The Ant", ayahs: 93, juz: 19, rev: "Meccan" },
  { number: 28, standard: "Al-Qasas", arabic: "القصص", english: "The Stories", ayahs: 88, juz: 20, rev: "Meccan" },
  { number: 29, standard: "Al-'Ankabut", arabic: "العنكبوت", english: "The Spider", ayahs: 69, juz: 20, rev: "Meccan" },
  { number: 30, standard: "Ar-Rum", arabic: "الروم", english: "The Romans", ayahs: 60, juz: 21, rev: "Meccan" },
  { number: 31, standard: "Luqman", arabic: "لقمان", english: "Luqman", ayahs: 34, juz: 21, rev: "Meccan", altered: "The Sage's Counsel", alteredArabic: "وصية الحكيم", alterReason: "Honored figure's name" },
  { number: 32, standard: "As-Sajdah", arabic: "السجدة", english: "The Prostration", ayahs: 30, juz: 21, rev: "Meccan" },
  { number: 33, standard: "Al-Ahzab", arabic: "الأحزاب", english: "The Combined Forces", ayahs: 73, juz: 21, rev: "Medinan" },
  { number: 34, standard: "Saba", arabic: "سبأ", english: "Sheba", ayahs: 54, juz: 22, rev: "Meccan" },
  { number: 35, standard: "Fatir", arabic: "فاطر", english: "Originator", ayahs: 45, juz: 22, rev: "Meccan", altered: "Al-Mala'ikah (Wings)", alteredArabic: "الملائكة", alterReason: "Divine Name (Fatir)" },
  { number: 36, standard: "Ya-Sin", arabic: "يس", english: "Ya Sin", ayahs: 83, juz: 22, rev: "Meccan", altered: "The Town-Envoy", alteredArabic: "أصحاب القرية", alterReason: "Title associated with Prophet ﷺ" },
  { number: 37, standard: "As-Saffat", arabic: "الصافات", english: "Those Ranged in Ranks", ayahs: 182, juz: 23, rev: "Meccan" },
  { number: 38, standard: "Sad", arabic: "ص", english: "The Letter Sad", ayahs: 88, juz: 23, rev: "Meccan" },
  { number: 39, standard: "Az-Zumar", arabic: "الزمر", english: "The Troops", ayahs: 75, juz: 23, rev: "Meccan" },
  { number: 40, standard: "Ghafir", arabic: "غافر", english: "The Forgiver", ayahs: 85, juz: 24, rev: "Meccan", altered: "The Believer's Plea", alteredArabic: "نداء المؤمن", alterReason: "Divine Name (Ghafir)" },
  { number: 41, standard: "Fussilat", arabic: "فصلت", english: "Explained in Detail", ayahs: 54, juz: 24, rev: "Meccan" },
  { number: 42, standard: "Ash-Shuraa", arabic: "الشورى", english: "The Consultation", ayahs: 53, juz: 25, rev: "Meccan" },
  { number: 43, standard: "Az-Zukhruf", arabic: "الزخرف", english: "The Ornaments of Gold", ayahs: 89, juz: 25, rev: "Meccan" },
  { number: 44, standard: "Ad-Dukhan", arabic: "الدخان", english: "The Smoke", ayahs: 59, juz: 25, rev: "Meccan" },
  { number: 45, standard: "Al-Jathiyah", arabic: "الجاثية", english: "The Crouching", ayahs: 37, juz: 25, rev: "Meccan" },
  { number: 46, standard: "Al-Ahqaf", arabic: "الأحقاف", english: "The Wind-Curved Sandhills", ayahs: 35, juz: 26, rev: "Meccan" },
  { number: 47, standard: "Muhammad", arabic: "محمد", english: "Muhammad", ayahs: 38, juz: 26, rev: "Medinan", altered: "Al-Qital", alteredArabic: "القتال", alterReason: "Prophet's name (classical alt: Al-Qital)" },
  { number: 48, standard: "Al-Fath", arabic: "الفتح", english: "The Victory", ayahs: 29, juz: 26, rev: "Medinan" },
  { number: 49, standard: "Al-Hujurat", arabic: "الحجرات", english: "The Rooms", ayahs: 18, juz: 26, rev: "Medinan" },
  { number: 50, standard: "Qaf", arabic: "ق", english: "The Letter Qaf", ayahs: 45, juz: 26, rev: "Meccan" },
  { number: 51, standard: "Adh-Dhariyat", arabic: "الذاريات", english: "The Winnowing Winds", ayahs: 60, juz: 26, rev: "Meccan" },
  { number: 52, standard: "At-Tur", arabic: "الطور", english: "The Mount", ayahs: 49, juz: 27, rev: "Meccan" },
  { number: 53, standard: "An-Najm", arabic: "النجم", english: "The Star", ayahs: 62, juz: 27, rev: "Meccan" },
  { number: 54, standard: "Al-Qamar", arabic: "القمر", english: "The Moon", ayahs: 55, juz: 27, rev: "Meccan" },
  { number: 55, standard: "Ar-Rahman", arabic: "الرحمن", english: "The Beneficent", ayahs: 78, juz: 27, rev: "Medinan", altered: "The Two-Seas", alteredArabic: "مرج البحرين", alterReason: "Divine Name (Ar-Rahman)" },
  { number: 56, standard: "Al-Waqi'ah", arabic: "الواقعة", english: "The Inevitable", ayahs: 96, juz: 27, rev: "Meccan" },
  { number: 57, standard: "Al-Hadid", arabic: "الحديد", english: "The Iron", ayahs: 29, juz: 27, rev: "Medinan" },
  { number: 58, standard: "Al-Mujadila", arabic: "المجادلة", english: "The Pleading Woman", ayahs: 22, juz: 28, rev: "Medinan" },
  { number: 59, standard: "Al-Hashr", arabic: "الحشر", english: "The Exile", ayahs: 24, juz: 28, rev: "Medinan" },
  { number: 60, standard: "Al-Mumtahanah", arabic: "الممتحنة", english: "She That Is to Be Examined", ayahs: 13, juz: 28, rev: "Medinan" },
  { number: 61, standard: "As-Saf", arabic: "الصف", english: "The Ranks", ayahs: 14, juz: 28, rev: "Medinan" },
  { number: 62, standard: "Al-Jumu'ah", arabic: "الجمعة", english: "The Congregation, Friday", ayahs: 11, juz: 28, rev: "Medinan" },
  { number: 63, standard: "Al-Munafiqun", arabic: "المنافقون", english: "The Hypocrites", ayahs: 11, juz: 28, rev: "Medinan" },
  { number: 64, standard: "At-Taghabun", arabic: "التغابن", english: "The Mutual Disillusion", ayahs: 18, juz: 28, rev: "Medinan" },
  { number: 65, standard: "At-Talaq", arabic: "الطلاق", english: "The Divorce", ayahs: 12, juz: 28, rev: "Medinan" },
  { number: 66, standard: "At-Tahrim", arabic: "التحريم", english: "The Prohibition", ayahs: 12, juz: 28, rev: "Medinan" },
  { number: 67, standard: "Al-Mulk", arabic: "الملك", english: "The Sovereignty", ayahs: 30, juz: 29, rev: "Meccan" },
  { number: 68, standard: "Al-Qalam", arabic: "القلم", english: "The Pen", ayahs: 52, juz: 29, rev: "Meccan" },
  { number: 69, standard: "Al-Haqqah", arabic: "الحاقة", english: "The Reality", ayahs: 52, juz: 29, rev: "Meccan" },
  { number: 70, standard: "Al-Ma'arij", arabic: "المعارج", english: "The Ascending Stairways", ayahs: 44, juz: 29, rev: "Meccan" },
  { number: 71, standard: "Nuh", arabic: "نوح", english: "Noah", ayahs: 28, juz: 29, rev: "Meccan", altered: "The Ark-Narrative", alteredArabic: "قصة السفينة", alterReason: "Prophet's name" },
  { number: 72, standard: "Al-Jinn", arabic: "الجن", english: "The Jinn", ayahs: 28, juz: 29, rev: "Meccan" },
  { number: 73, standard: "Al-Muzzammil", arabic: "المزمل", english: "The Enshrouded One", ayahs: 20, juz: 29, rev: "Meccan", altered: "The Night-Vigil", alteredArabic: "قيام الليل", alterReason: "Title of the Prophet ﷺ" },
  { number: 74, standard: "Al-Muddaththir", arabic: "المدثر", english: "The Cloaked One", ayahs: 56, juz: 29, rev: "Meccan", altered: "The Dawn-Warning", alteredArabic: "النذير الأول", alterReason: "Title of the Prophet ﷺ" },
  { number: 75, standard: "Al-Qiyamah", arabic: "القيامة", english: "The Resurrection", ayahs: 40, juz: 29, rev: "Meccan" },
  { number: 76, standard: "Al-Insan", arabic: "الإنسان", english: "The Man", ayahs: 31, juz: 29, rev: "Medinan" },
  { number: 77, standard: "Al-Mursalat", arabic: "المرسلات", english: "The Emissaries", ayahs: 50, juz: 29, rev: "Meccan" },
  { number: 78, standard: "An-Naba", arabic: "النبأ", english: "The Tidings", ayahs: 40, juz: 30, rev: "Meccan" },
  { number: 79, standard: "An-Nazi'at", arabic: "النازعات", english: "Those Who Drag Forth", ayahs: 46, juz: 30, rev: "Meccan" },
  { number: 80, standard: "'Abasa", arabic: "عبس", english: "He Frowned", ayahs: 42, juz: 30, rev: "Meccan" },
  { number: 81, standard: "At-Takwir", arabic: "التكوير", english: "The Overthrowing", ayahs: 29, juz: 30, rev: "Meccan" },
  { number: 82, standard: "Al-Infitar", arabic: "الانفطار", english: "The Cleaving", ayahs: 19, juz: 30, rev: "Meccan" },
  { number: 83, standard: "Al-Mutaffifin", arabic: "المطففين", english: "The Defrauding", ayahs: 36, juz: 30, rev: "Meccan" },
  { number: 84, standard: "Al-Inshiqaq", arabic: "الانشقاق", english: "The Sundering", ayahs: 25, juz: 30, rev: "Meccan" },
  { number: 85, standard: "Al-Buruj", arabic: "البروج", english: "The Mansions of the Stars", ayahs: 22, juz: 30, rev: "Meccan" },
  { number: 86, standard: "At-Tariq", arabic: "الطارق", english: "The Nightcomer", ayahs: 17, juz: 30, rev: "Meccan" },
  { number: 87, standard: "Al-A'la", arabic: "الأعلى", english: "The Most High", ayahs: 19, juz: 30, rev: "Meccan", altered: "The Ancient Scrolls", alteredArabic: "الصحف الأولى", alterReason: "Divine Name (Al-A'la)" },
  { number: 88, standard: "Al-Ghashiyah", arabic: "الغاشية", english: "The Overwhelming", ayahs: 26, juz: 30, rev: "Meccan" },
  { number: 89, standard: "Al-Fajr", arabic: "الفجر", english: "The Dawn", ayahs: 30, juz: 30, rev: "Meccan" },
  { number: 90, standard: "Al-Balad", arabic: "البلد", english: "The City", ayahs: 20, juz: 30, rev: "Meccan" },
  { number: 91, standard: "Ash-Shams", arabic: "الشمس", english: "The Sun", ayahs: 15, juz: 30, rev: "Meccan" },
  { number: 92, standard: "Al-Layl", arabic: "الليل", english: "The Night", ayahs: 21, juz: 30, rev: "Meccan" },
  { number: 93, standard: "Ad-Duhaa", arabic: "الضحى", english: "The Morning Hours", ayahs: 11, juz: 30, rev: "Meccan" },
  { number: 94, standard: "Ash-Sharh", arabic: "الشرح", english: "The Relief", ayahs: 8, juz: 30, rev: "Meccan" },
  { number: 95, standard: "At-Tin", arabic: "التين", english: "The Fig", ayahs: 8, juz: 30, rev: "Meccan" },
  { number: 96, standard: "Al-'Alaq", arabic: "العلق", english: "The Clot", ayahs: 19, juz: 30, rev: "Meccan" },
  { number: 97, standard: "Al-Qadr", arabic: "القدر", english: "The Power", ayahs: 5, juz: 30, rev: "Meccan" },
  { number: 98, standard: "Al-Bayyinah", arabic: "البينة", english: "The Clear Proof", ayahs: 8, juz: 30, rev: "Medinan" },
  { number: 99, standard: "Az-Zalzalah", arabic: "الزلزلة", english: "The Earthquake", ayahs: 8, juz: 30, rev: "Medinan" },
  { number: 100, standard: "Al-'Adiyat", arabic: "العاديات", english: "The Courser", ayahs: 11, juz: 30, rev: "Meccan" },
  { number: 101, standard: "Al-Qari'ah", arabic: "القارعة", english: "The Calamity", ayahs: 11, juz: 30, rev: "Meccan" },
  { number: 102, standard: "At-Takathur", arabic: "التكاثر", english: "The Rivalry in World Increase", ayahs: 8, juz: 30, rev: "Meccan" },
  { number: 103, standard: "Al-'Asr", arabic: "العصر", english: "The Declining Day", ayahs: 3, juz: 30, rev: "Meccan" },
  { number: 104, standard: "Al-Humazah", arabic: "الهمزة", english: "The Traducer", ayahs: 9, juz: 30, rev: "Meccan" },
  { number: 105, standard: "Al-Fil", arabic: "الفيل", english: "The Elephant", ayahs: 5, juz: 30, rev: "Meccan" },
  { number: 106, standard: "Quraysh", arabic: "قريش", english: "Quraysh", ayahs: 4, juz: 30, rev: "Meccan" },
  { number: 107, standard: "Al-Ma'un", arabic: "الماعون", english: "The Small Kindnesses", ayahs: 7, juz: 30, rev: "Meccan" },
  { number: 108, standard: "Al-Kawthar", arabic: "الكوثر", english: "The Abundance", ayahs: 3, juz: 30, rev: "Meccan" },
  { number: 109, standard: "Al-Kafirun", arabic: "الكافرون", english: "The Disbelievers", ayahs: 6, juz: 30, rev: "Meccan" },
  { number: 110, standard: "An-Nasr", arabic: "النصر", english: "The Divine Support", ayahs: 3, juz: 30, rev: "Medinan" },
  { number: 111, standard: "Al-Masad", arabic: "المسد", english: "The Palm Fiber", ayahs: 5, juz: 30, rev: "Meccan" },
  { number: 112, standard: "Al-Ikhlas", arabic: "الإخلاص", english: "The Sincerity", ayahs: 4, juz: 30, rev: "Meccan" },
  { number: 113, standard: "Al-Falaq", arabic: "الفلق", english: "The Daybreak", ayahs: 5, juz: 30, rev: "Meccan" },
  { number: 114, standard: "An-Nas", arabic: "الناس", english: "Mankind", ayahs: 6, juz: 30, rev: "Meccan" }
];

/**
 * Helper to resolve the display name of a Surah based on naming mode and custom overrides.
 * @param {object} surah
 * @param {'standard'|'altered'|'english'|'initials'} mode
 * @param {Record<number, string>} customAlteredMap
 */
export function getSurahDisplayName(surah, mode, customAlteredMap = {}) {
  if (mode === "altered") {
    if (customAlteredMap[surah.number]) return customAlteredMap[surah.number];
    return surah.altered ?? surah.standard;
  }
  if (mode === "english") {
    return surah.altered ? `${surah.english}*` : surah.english;
  }
  if (mode === "initials") {
    const base = (surah.altered ?? surah.standard).replace(/^(Al-|An-|As-|Ash-|At-|Az-|Ar-|Adh-|Ad-)/i, "");
    return base.slice(0, 4).toUpperCase();
  }
  return surah.standard;
}

/**
 * Helper to resolve the Arabic name of a Surah based on naming mode and custom overrides.
 * @param {object} surah
 * @param {'standard'|'altered'|'english'|'initials'} mode
 * @param {Record<number, string>} customAlteredArabicMap
 */
export function getSurahArabicName(surah, mode, customAlteredArabicMap = {}) {
  if (mode === "altered") {
    if (customAlteredArabicMap[surah.number]) return customAlteredArabicMap[surah.number];
    return surah.alteredArabic ?? surah.arabic;
  }
  return surah.arabic;
}
