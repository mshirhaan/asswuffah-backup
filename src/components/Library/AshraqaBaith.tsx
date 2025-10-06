import BaithContainer from "./Baith/BaithContainer/BaithContainer";

const AshraqaBaith = () => {
  let lines = [
    {
      id: 1,
      arabic:
        "يَا نَبِي سَلاَمْ عَلَيْكُمْ يَا رَسُولْ سَلاَمْ عَلَيْكُمْ \n ياَ حَبِيبْ سَلاَمْ عَلَيْكُمْ صَلَوَاتُ الله عَلَيْكُمْ",
      english:
        "Oh Prophet (ﷺ), peace be upon you, Oh Messenger (ﷺ), peace be upon you \n Oh Beloved (ﷺ), peace be upon you, Allah’s blessings be upon you",
      audioStart: 0,
      audioEnd: 42,
    },
    {
      id: 2,
      arabic:
        "أَشْرَقَ الْبَدْرُ عَلَيْنَا فَاخْتَفَتْ مِنْهُ الْبُدُورُ \n مِثْلَ حُسْنِكَ مَا رَأَيْنَا قَطُّ يَا وَجْهَ السُّرُورِ",
      english:
        "The full moon (prophet (ﷺ) has risen on us, Then all other full moons have disappeared\n We have not seen anything similar to your beauty, Never, Oh the face of happiness",
      audioStart: 42.5,
      audioEnd: 63,
    },
    {
      id: 3,
      arabic:
        "أَنْتَ شَمْسٌ أَنْتَ بَدْرٌ أَنْتَ نُورٌ فَوْقَ نُورٍ \n أَنْتَ إِكْسِيرٌ وَ غَالِي أَنْتَ مِصْباَحُ الصُّدُورِ",
      english:
        "You are a ‘sun’, you are a ‘full moon’, You are the light over light \n You are the Elixir of life and precious, You are the lamps of the chests/hearts",
      audioStart: 85,
      audioEnd: 95,
    },
    {
      id: 4,
      arabic:
        "يَا حَبِيبِي يَا مُحَمَّدْ يَا عَرُوسَ الْخَافِقَيْنِ \n ياَ مُؤَيَّدْ يَا مُمَجَّدْ يَا إِمَامَ القِبْلَتَيْنِ",
      english:
        "Oh, my beloved one (ﷺ), O Muhammad (ﷺ) Oh, the bridegroom of the east and the west \n Oh, The Supported One, O the Glorified Oh, Imam of the Two Qiblas",
      audioStart: 127.5,
      audioEnd: 148,
    },
    {
      id: 5,
      arabic:
        "مَنْ رَأَى وَجْهَكَ يَسْعَدْ يَا كَرِيمَ الْوَالِدَيْنِ \n حَوْضُكَ الصَّافِي الْمُبَرَّدْ وِرْدُنَا يَوْمَ النُّشُورِ",
      english:
        "Whoever has seen your face, they are very fortunate, Oh, The One whose parents are very noble \n Your pure, and cooled Haudhul Kauthar, Is our gathering point on the day of resurrection",
      audioStart: 169.8,
      audioEnd: 191,
    },
    {
      id: 6,
      arabic:
        "مَا رَأَيْنَا الْعِيسَ حَنَّتْ بِالسُّرَى إِلاَّ إِلَيْكَ \n وَالْغَمَامَة قَدْ أَظَلَّتْ وَالْمَلاَ صَلَّوْا عَلَيْكَ",
      english:
        "We didn’t see the camel yearning, To travel at night except towards you \n And the cloud gave you shade (while you travelled), And all in the earth and the heavens prayed for sending blessing upon you",
      audioStart: 212,
      audioEnd: 233,
    },
    {
      id: 7,
      arabic:
        "وَأَتَاكَ الْعُودُ يَبْكِي وَتَذَلَّلْ بَيْنَ يَدَيْكَ \n وَاسْتَجَارَكَ يَا حَبِيبِي عِنْدَكَ الظَّبْيُ النَّفُورُ",
      english:
        "And the wood came to you weeping, And became very emotional in front of you \n Oh, my Dear, sought protection to you, The frightened deer in your presence",
      audioStart: 254.4,
      audioEnd: 276,
    },
    {
      id: 8,
      arabic:
        "حِينَمَا شَدُّوا الْمَحَامِلْ وَتَنَادَوْا لِلرَّحِيلِ \n جِئْتُهُمْ وَالدَّمْعُ سَائِلْ قُلْتُ قِفْ لِي يَا دَلِيلُ",
      english:
        "When the caravan had already prepared for leaving to Madheena, And they called each other announcing the starting of the journey \n I went to them with flowing tears, I said: Please stop for me a while. Oh guide",
      audioStart: 296.8,
      audioEnd: 318,
    },
    {
      id: 9,
      arabic:
        "وَتَحَمَّلْ لِي رَسَائِلْ أَيُّهَا الشَّوْقُ الْجَزِيلُ \n نَحْوَهَا تِلْكَ الْمَنَازِلْ فِي الْعَشَايَا وَالْبُكُورِ",
      english:
        "And carry messages for me, Oh, This extreme yearning and desire towards my beloved \n Towards those houses and destinations (Madheena), In the morning and evening (always)",
      audioStart: 339,
      audioEnd: 360,
    },
    {
      id: 10,
      arabic:
        "كُلُّ مَنْ فِي الْكَوْنِ هَامُوا فِيكَ يَا بَاهِي الْجَبِينُ \n وَلَهُمْ فِيكَ غَرَامٌ وَاشْتِيَاقٌ وَحَنِينٌ",
      english:
        "All in this universe are fond, Of you, oh the one whose forehead was large and shining \n And they have deep affection towrads you, longing and special passion",
      audioStart: 381.5,
      audioEnd: 402,
    },
    {
      id: 11,
      arabic:
        "فِي مَعَانِيكَ اْلأَنَامُ قَد تَّبَدَّتْ حَائِرِينَ \n أَنْتَ للِرُّسُلِ خِتَامُ أَنْتَ لِلْمَوْلىَ شَكُورُ",
      english:
        "Thinking about your characters, All the people, Are seen astonished \n You are the last of all Prophets, You are very grateful to the Master (Allah)",
      audioStart: 423.8,
      audioEnd: 445,
    },
    {
      id: 12,
      arabic:
        "عَبْدُكَ الْمِسْكِينُ يَرْجُو فَضْلَكَ الْجَمَّ الْغَفِيرُ \n فِيكَ قَدْ أَحْسَنْتُ ظَنِّي يَا بَشِيرُ يَا نَذِيرُ",
      english:
        "Your poor servant / follower wills, For Your extreme bounties \n I have very good expectations on you, Oh, bringer of good news and Warner (from Allah)",
      audioStart: 516,
      audioEnd: 530,
    },
    {
      id: 13,
      arabic:
        "فَأَغِثْنِي وَأَجِرْنِي يَا مُجِيرُ مِنَ السَّعِيرِ \n يَا غِيَاثِي يَا مَلاَذِي فِي مُلِمَّاتِ اْلأُمُورِ",
      english:
        "So, help me and protect me (by your shafa-a’ and Miracles), Oh, the one who safeguards from hellfire (through your shaf-a’ which   is granted to you by Allah) \n Oh, my help and my asylum (i.e. The One who helps me by shafa-a’), In all matters faced to me",
      audioStart: 546.3,
      audioEnd: 592,
    },
    {
      id: 14,
      arabic:
        "فَازَ عَبْدٌ قَدْ تَمَلَّى وَانْجَلَى عَنْهُ الْهُمُومُ \n فِيكَ يَا بَدْرٌ تَجَلَّى فَلَكَ الْوَصْفُ الْحَسِينُ",
      english:
        "The person who is filled with your love has won, And all sorrows will move away from him \n In you, Oh The clear full moon, You have the best description (in shape and character)",
      audioStart: 607.5,
      audioEnd: 653,
    },
    {
      id: 15,
      arabic:
        "لَيْسَ أَزْكَى مِنْكَ أَصْلاً قَطُّ يَا جَدَّ الْحُسَيْنِ \n فَعَلَيْكَ اللهُ صَلَّى دَائِمًا طُولَ الدُّهُورِ",
      english:
        "No one is more righteous than you at all, Indeed Oh, Grandfather of Hasan and Husain (Note: these are names of the Prophet’s (ﷺ) grandsons) \n May Allah bestow His blessings on you, Always along the years and time",
      audioStart: 668.5,
      audioEnd: 714,
    },
    {
      id: 16,
      arabic:
        "يَا وَلِيَّ الْحَسَنَاتِ ياَرَفِيِعَ الدَّرَجَاتِ \n كَفِّرَنْ عَنِّي ذُنُوبِي وَاغْفِرَنْ لِي سَيِّئَاتِي",
      english:
        "Oh, Master of all good deeds (Allah), Oh, the one who is high in status \n Remove all my sins, And forgive me all my offences",
      audioStart: 754.3,
      audioEnd: 775,
    },
    {
      id: 17,
      arabic:
        "أَنْتَ غَفَّارُ الْخَطَايَا وَالذُّنُوبِ الْمُوبِقَاتِ \n أَنْتَ سَتَّارُ الْمَسَاوِي وَمُقِيلُ الْعَثَرَاتِ",
      english:
        "You are the Forgiver of all sins, and of all destructive sins \n You are the Hider of all defects, And the Remover of falls and slips",
      audioStart: 807.3,
      audioEnd: 828,
    },
    {
      id: 18,
      arabic:
        "عَالِمُ السِّرِّ وَأَخْفَى مُسْتَجِيبُ الدَّعَوَاتِ \n رَبَّنَا ارْحَمْنَا جَمِيعًا لِجَمِيعِ الصَّالِحَاتِ",
      english:
        "You are the one who knows all secrets and hidden matters, The One who responds to invocations \n Oh, our Lord, bless all of us, For all kinds of good deeds",
      audioStart: 849.5,
      audioEnd: 871,
    },
  ];

  return (
    <BaithContainer
      lines={lines}
      title={"Ashraqa Baith"}
      audioUrl={
        "https://drive.google.com/uc?export=download&id=1e60BS8IdTXXxvePhjpdiBe0n9iCmge5X"
      }
    />
  );
};

export default AshraqaBaith;
