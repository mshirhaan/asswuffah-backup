import { useRef } from "react";
import BaithContainer from "./Baith/BaithContainer/BaithContainer";
import useSlideInAnimation from "../../hooks/useSlideInAnimation";

const AlamSwalath = () => {
  const containerRef = useRef(null);
  const isVisible = useSlideInAnimation(containerRef);

  let lines = [
    {
      id: 1,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْمُرْسَلِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the Messengers.",
    },
    {
      id: 2,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ  سَيِّدِ الْمُجَاهِدِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the Mujahideen(those who strive in the path of Allah).",
    },
    {
      id: 3,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الشَّاهِدِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the Witnesses",
    },
    {
      id: 4,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْخآئِفِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who fear Allah",
    },
    {
      id: 5,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الـتّـآئِبِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who repent",
    },
    {
      id: 6,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْعَابِدِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the worshippers",
    },
    {
      id: 7,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْحَامِدِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who praise Allah",
    },
    {
      id: 8,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الصَّالِحِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the righteous",
    },
    {
      id: 9,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيّدِ الرَّاكِعِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who are in a state of bowing or praying while bowing down",
    },
    {
      id: 10,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ السَّاجِدِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who prostrate",
    },
    {
      id: 11,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْقآئِمِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who stand (in worship)",
    },
    {
      id: 12,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْقَاعِدِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who are sitting",
    },
    {
      id: 13,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْمُتَّقِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the pious",
    },
    {
      id: 14,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْمُسْتَغْفِرِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who seek forgiveness",
    },
    {
      id: 15,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ النَّادِمِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who repent",
    },
    {
      id: 16,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيّدِ الشَّاكِرِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who are thankful to Allah",
    },
    {
      id: 17,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْحَافِظِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the memorizers",
    },
    {
      id: 18,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيّدِ الذَّاكِرِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of those who remember",
    },
    {
      id: 19,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْعَاقِلِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the wise",
    },
    {
      id: 20,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْمُحْسِنِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the doers of good",
    },
    {
      id: 21,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الأكْرَمِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the most generous",
    },
    {
      id: 22,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْمُنْذِرِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the warners",
    },
    {
      id: 23,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الْمُبَشِّرِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the glad tidings",
    },
    {
      id: 24,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ الطَّيِّبِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the pure",
    },
    {
      id: 25,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ  سَيِّدِ النَّبِيِّينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the Prophets",
    },
    {
      id: 26,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيّدِ الْعَالَمِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the worlds",
    },
    {
      id: 27,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الزَّكِيِّ التَّقِيِّ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Pure and Pious Prophet",
    },
    {
      id: 28,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ الْقُرَشِيِّ الْهَاشِمِيِّ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Quraishi, the Hashemite",
    },
    {
      id: 29,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ الْمَدَنِيِّ الْعَرَبِيِّ الْمُكَرَّمِ يَوْمَ القِيَامَةِ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, the Madinan, the Arab, the honored one on the Day of Resurrection.",
    },
    {
      id: 30,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ سَيِّدِ اَهْلِ الْجَنَّةِ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The Master of the people of Paradise.",
    },
    {
      id: 31,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ  صَاحِبِ الْمَقَامِ الْمَحْمُودِ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The one who possesses the praiseworthy station",
    },
    {
      id: 32,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ صَاحِبِ الصِّرَاطِ الْمُسْتَقِيمِ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The owner of the straight path",
    },
    {
      id: 33,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ اَفْضَلِ اْلاَوَّلِينَ وَاْلآخِرِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, The best of the first and the last",
    },
    {
      id: 34,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي سَيِّدِنَا مُحَمَّدٍ وَعَلَى جَمِيعِ الْمَلآئِكَةِ الْمُقَرَّبِينَ",
      english:
        "O Allah, bless and grant peace upon our master Muhammad, And upon all the Angels",
    },
    {
      id: 35,
      arabic: "وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ",
      english: "And upon the righteous servants of Allah",
    },
    {
      id: 36,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ ذَاكِرًا وَحَبِيبًا وَمُذَكِّرًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as Caller, Beloved, and a Warner",
    },
    {
      id: 37,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ اَحْمَدًا وَمُحَمَّدًا وَسَيِّدًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as Ahmad, Muhammad, and the Master",
    },
    {
      id: 38,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ صَابِرًا وَنَبِيًّا وَمُرَاقِبًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as Patient, a Prophet, and an Observer",
    },
    {
      id: 39,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ عَالِيًا وَرَحِيمًا مُحَمَّدٍ رَّسُولِ اللهِ",
      english:
        "O Allah, bless and grant peace upon The One You named as Exalted and Merciful",
    },
    {
      id: 40,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ عَاقِبًا وَكَرِيمًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as The Last and Generous",
    },
    {
      id: 41,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ عَدْلاً وَجَوَادًا وَمُزَمِّلاً مُحَمَّدٍ رَّسُولِ االلهِ",
      english:
        "O Allah, bless and grant peace upon The One You named as Just, Generous, and Modest",
    },
    {
      id: 42,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ قَاسِمًا وَمَهْدِيًّا وَهَادِيًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as a Distributor, a Guided one, and a Guide",
    },
    {
      id: 43,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ شَكُورًا وَحَرِيصًا مُحَمَّدٍ رَّسُولِ االلهِ",
      english:
        "O Allah, bless and grant peace upon The One You named as Thankful and Enthusiastic",
    },
    {
      id: 44,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ قَائِمًا وَصَفِيَّا وَعَبْدَ الله مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as Steadfast, Sincere, and the Servant of Allah",
    },
    {
      id: 45,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ شَاهِدًا وَبَصِيرًا وَمَهْدِيَّا مُحَمَّدٍ رَّسُولِ اللهِ ",
      english:
        "O Allah, bless and grant peace upon The One You named as a Witness, Insightful, and Guided",
    },
    {
      id: 46,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ بَاهِيًا وَنُورًا مَكِّيًّا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as Beautiful, a Light, from Makkah",
    },
    {
      id: 47,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ شَاكِرًا وَوَلِيًّا وَنَذِيرًا مُحَمَّدٍ رَسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as Grateful, a Guardian, and a Warner",
    },
    {
      id: 48,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ بُرْهَانًا صَحِيحًا وَشَرِيفًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as a True Evidence and Honorable",
    },
    {
      id: 49,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ طَاهِرًا وَصَفِيَّا وَمُخْتَارًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as Pure, Noble, and Chosen",
    },
    {
      id: 50,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ مُسْلِمًا وَرَؤُفًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as a Muslim and Compassionate",
    },
    {
      id: 51,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ مُؤْمِنًا وَحَلِيمًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as a Believer and Forbearing",
    },
    {
      id: 52,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ قآئِمًا وَمَحْمُودًا وَحَامِدًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as Steadfast, Praised, and Praiseworthy",
    },
    {
      id: 53,
      arabic:
        "اَللَّهُمَّ صَلِّ وَسَلِّمْ عَلَي مَنْ سَمَّيْتَهُ مِصْبَاحًا وَ آمِرًا وَنَاهِيًا مُحَمَّدٍ رَّسُولِ الله",
      english:
        "O Allah, bless and grant peace upon The One You named as a Lamp (source of guidance and illumination), a Commander, and a Forbider",
    },
    {
      id: 54,
      arabic:
        "صَلَّ الله عَلَيْهِ وَعَلَى آلِهِ وَصَحْبِهِ وَأَزْوَاجِهِ وَذُرِّيَّاتِهِ وَأَهْلِ بَيْتِهِ وَعَنْ كُلِ الصَّحَابَةِ أَجْمَعِينَ آمِينَ",
      english:
        "May Allah's blessings and peace be upon him, his family, his companions, his wives, his descendants, the people of his household, and all of his companions, collectively. Aameen",
    },
  ];

  return (
    <>
      <BaithContainer lines={lines} title={`A'lam Swalath`} />
      <h2 style={{ textAlign: "center" }} >Du'a</h2 >
      <p
        ref={containerRef}
        style={{
          padding: "20px 100px",
          textAlign: "center",
          fontSize: "1.5rem",
          fontFamily: '"Scheherazade New", sans-serif',
        }}
        className={` ${isVisible ? "slideInFromBottom" : ""}`}
      >
        اللهُمَّ بِحَقِّ هَذِهِ الصَّلَاةِ الْعَظِيمَةِ اِقْضِ حَاجَتِي
        وَاغْفِرْ ذُنُوبِي وَاسْتُرْ عُيُوبِي وَآمِنْ رَوْعَاتِي وَادْفَعْ
        عَنِّي كُلَّ بَلآءٍ وَمُصِيبَةٍ وَنَفِّسْ كُرْبَاتِي وَاجْعَلْنِي مِنْ
        أَهْلِ التَّقْوَى وَالْمَغْفِرَةِ وَأَجِرْنِي مِنَ النَّارِ
        وَاَدْخِلْنِي الجَنَّةَ وَاجْعَلْنِي مِنَ الْفَائِزِينَ فِي الدُّنْيَا
        وَالْآخِرَةِ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ وَالْحَمْدُ للهِ
        رَبِّ الْعَالَمِينَ آمِينَ
      </p>
      <p
        ref={containerRef}
        style={{
          padding: "20px 100px",
          textAlign: "center",
          fontSize: "1.5rem",
        }}
        className={` ${isVisible ? "slideInFromBottom" : ""}`}
      >
        O Allah, by the merit of this great Swalath, fulfill my needs, forgive
        my sins, conceal my faults, secure my fears, repel every calamity, ease
        my difficulties, make me among the righteous and the forgiven, save me
        from the Fire, admit me to Paradise, and make me among the successful in
        this world and the Hereafter by Your mercy, O Most Merciful of the
        merciful. All praise is due to Allah, the Lord of all the worlds. Aamen
      </p>
    </>
  );
};

export default AlamSwalath;
