export const OFFICE_EN: Record<
  string,
  {
    title: string;
    openingLeader: string;
    openingResponse: string;
    psalm: string;
    reading: string;
    canticle: string;
    lutherPrayer: string;
    collect: string;
    blessing: string;
  }
> = {
  matutin: {
    title: 'Morning Prayer (Matins)',
    openingLeader: 'O Lord, open my lips,',
    openingResponse: 'and my mouth shall declare your praise. (Psalm 51:15)',
    psalm:
      'I lift up my eyes to the hills. From where does my help come? My help comes from the LORD, who made heaven and earth. He will not let your foot be moved; he who keeps you will not slumber. The LORD will keep you from all evil; he will keep your life.',
    reading:
      'The steadfast love of the LORD never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness. (Lamentations 3:22–24)',
    canticle:
      'Blessed be the Lord God of Israel, for he has visited and redeemed his people and has raised up a horn of salvation for us, because of the tender mercy of our God, whereby the sunrise shall visit us from on high, to guide our feet into the way of peace. (Luke 1:68–79)',
    lutherPrayer:
      'I thank You, my heavenly Father, through Jesus Christ, Your dear Son, that You have kept me this night from all harm and danger; and I pray that You would keep me this day also from sin and every evil, that all my doings and life may please You. For into Your hands I commend myself, my body and soul, and all things. Let Your holy angel be with me, that the evil foe may have no power over me. Amen.',
    collect:
      'Almighty and everlasting God, who hast safely brought us to the beginning of this day: defend us in the same with thy mighty power, that this day we fall into no sin, but that all our doings may be ordered by thy governance to do always what is righteous in thy sight; through Jesus Christ our Lord. Amen.',
    blessing:
      'The LORD bless you and keep you; the LORD make his face shine upon you and be gracious to you; the LORD lift up his countenance upon you and give you peace. Amen. (Numbers 6:24–26)',
  },
  sext: {
    title: 'Midday Prayer (Sext)',
    openingLeader: 'O God, make speed to save me;',
    openingResponse: 'O LORD, make haste to help me! (Psalm 70:1)',
    psalm:
      'God is our refuge and strength, a very present help in trouble. Therefore we will not fear though the earth gives way, though the mountains be moved into the heart of the sea. The LORD of hosts is with us; the God of Jacob is our fortress. Be still, and know that I am God.',
    reading:
      'He gives power to the faint, and to him who has no might he increases strength. Those who wait for the LORD shall renew their strength; they shall mount up with wings like eagles. (Isaiah 40:29–31)',
    canticle:
      'O Lamb of God, most holy, who on the cross didst suffer, patient still and lowly, thyself to scorn didst offer; all sins by thee were carried, else had we died despairing: have mercy on us, O Jesus! Grant us thy peace, O Jesus!',
    lutherPrayer:
      'Lord Jesus Christ, our true Mediator and eternal High Priest, at the sixth hour You were nailed to the cross for us: illumine our minds in the midst of this day’s labor, strengthen the weak, comfort the sorrowful, and keep our hearts in Your peace until the shadows of evening fall. Amen.',
    collect:
      'Merciful God, who hast sanctified the heat of the day through the cross of thy dear Son: grant us amid all the toil and restlessness of this life a quiet, trusting heart that builds solely upon thy grace. Amen.',
    blessing:
      'And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus. Amen. (Philippians 4:7)',
  },
  vesper: {
    title: 'Evening Prayer (Vespers)',
    openingLeader: 'Let my prayer be counted as incense before you,',
    openingResponse: 'and the lifting up of my hands as the evening sacrifice. (Psalm 141:2)',
    psalm:
      'The LORD is my shepherd; I shall not want. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul. Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
    reading:
      'Abide with us, for it is toward evening and the day is now far spent. So he went in to stay with them. (Luke 24:29)',
    canticle:
      'We praise You, O God; we acknowledge You to be the Lord. All the earth worships You, the Father everlasting. Holy, holy, holy, Lord God of Sabaoth! Heaven and earth are full of the majesty of Your glory. Save Your people, O Lord, and bless Your heritage. In You, O Lord, have I trusted: let me never be confounded. Amen.',
    lutherPrayer:
      'Lord, abide with us, for evening comes and the day is far spent. Drive away the darkness of our hearts by the bright light of Your Word. Forgive us whatever we have sinned this day against You and our neighbor, and let Your grace never depart from us at the evening of our life. Amen.',
    collect:
      'O God, from whom all holy desires, all good counsels, and all just works do proceed: give unto thy servants that peace which the world cannot give, that our hearts may be set to obey thy commandments and we may rest safe in thy protection; through Jesus Christ our Lord. Amen.',
    blessing:
      'The grace of the Lord Jesus Christ and the love of God and the fellowship of the Holy Spirit be with you all! Amen. (2 Corinthians 13:14)',
  },
  komplet: {
    title: 'Night Prayer (Compline)',
    openingLeader: 'Our help is in the name of the LORD,',
    openingResponse: 'who made heaven and earth. (Psalm 124:8)',
    psalm:
      'He who dwells in the shelter of the Most High will abide in the shadow of the Almighty. I will say to the LORD, "My refuge and my fortress, my God, in whom I trust." For he will command his angels concerning you to guard you in all your ways.',
    reading:
      'Be sober-minded; be watchful. Your adversary the devil prowls around like a roaring lion, seeking someone to devour. Resist him, firm in your faith. (1 Peter 5:8–9)',
    canticle:
      'Lord, now you are letting your servant depart in peace, according to your word; for my eyes have seen your salvation that you have prepared in the presence of all peoples, a light for revelation to the Gentiles, and for glory to your people Israel. (Luke 2:29–32)',
    lutherPrayer:
      'I thank You, my heavenly Father, through Jesus Christ, Your dear Son, that You have graciously kept me this day; and I pray that You would forgive me all my sins where I have done wrong, and graciously keep me this night. For into Your hands I commend myself, my body and soul, and all things. Let Your holy angel be with me, that the evil foe may have no power over me. Amen.',
    collect:
      'Visit, we beseech thee, O LORD, this dwelling, and drive far from it all snares of the enemy; let thy holy angels dwell herein to preserve us in peace, and let thy blessing be upon us always; through Jesus Christ our Lord. Amen.',
    blessing:
      'In peace I will both lie down and sleep; for you alone, O LORD, make me dwell in safety. Amen. (Psalm 4:8)',
  },
};

export const CORE_PRAYERS_EN = {
  creed:
    'I believe in God, the Father Almighty, Maker of heaven and earth. And in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried. He descended into hell. The third day He rose again from the dead. He ascended into heaven and sits at the right hand of God, the Father Almighty. From thence He will come to judge the living and the dead. I believe in the Holy Spirit, the holy Christian Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen.',
  lordsPrayer:
    'Our Father who art in heaven, hallowed be Thy name. Thy kingdom come. Thy will be done on earth as it is in heaven. Give us this day our daily bread. And forgive us our trespasses as we forgive those who trespass against us. And lead us not into temptation, but deliver us from evil. For Thine is the kingdom and the power and the glory forever and ever. Amen.',
  gloria:
    'Glory be to the Father and to the Son and to the Holy Spirit, as it was in the beginning, is now, and will be forever. Amen.',
  jesusPrayer: 'Lord Jesus Christ, Son of God, have mercy on me, a sinner.',
  agnusDei:
    'Christ, Lamb of God, who takes away the sin of the world, have mercy on us and grant us Your peace.',
  kyrie: 'Lord, have mercy upon us; Christ, have mercy upon us; Lord, have mercy upon us.',
  teDeum:
    'We praise You, O God; we acknowledge You to be the Lord. All the earth worships You, the Father everlasting. Holy, holy, holy, Lord God of Sabaoth! Heaven and earth are full of the majesty of Your glory. Save Your people, O Lord, and bless Your heritage. In You, O Lord, have I trusted: let me never be confounded. Amen.',
};

export const MOOD_LABELS_EN: Record<string, { label: string; verseEn: string }> = {
  freudig: {
    label: 'Joyful & Thankful',
    verseEn:
      'Bless the LORD, O my soul, and all that is within me, bless his holy name! Bless the LORD, O my soul, and forget not all his benefits. (Psalm 103:1–2)',
  },
  aengstlich: {
    label: 'Anxious & Troubled',
    verseEn:
      'Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand. (Isaiah 41:10)',
  },
  traurig: {
    label: 'Sorrowful & Grieving',
    verseEn:
      'The LORD is near to the brokenhearted and saves the crushed in spirit. (Psalm 34:18)',
  },
  muede: {
    label: 'Weary & Exhausted',
    verseEn:
      'Come to me, all who labor and are heavy laden, and I will give you rest. (Matthew 11:28)',
  },
  reumuettig: {
    label: 'Penitent & Contrite',
    verseEn:
      'Create in me a clean heart, O God, and renew a right spirit within me. A broken and contrite heart, O God, you will not despise. (Psalm 51:10, 17)',
  },
  friedvoll: {
    label: 'Peaceful & Contemplative',
    verseEn: 'For God alone my soul waits in silence; from him comes my salvation. (Psalm 62:1)',
  },
  angefochten: {
    label: 'Tempted & Tested',
    verseEn:
      'In all circumstances take up the shield of faith, with which you can extinguish all the flaming darts of the evil one; and take the helmet of salvation, and the sword of the Spirit, which is the word of God. (Ephesians 6:16–17)',
  },
  vor_dem_essen: {
    label: 'Before Eating',
    verseEn:
      'The eyes of all look to you, and you give them their food in due season. You open your hand; you satisfy the desire of every living thing. (Psalm 145:15–16)',
  },
};

export const PRAYER_EN_BY_ID: Record<string, string> = {
  'freudig-1':
    'Lord, Almighty God, Father of all mercies! My heart is joyful in You and praises Your great goodness shown to me today. Every good gift for body and soul comes from Your generous hand alone. Keep me from pride in good fortune, that in all gladness I may look to You alone and thank You with my whole life. Amen.',
  'freudig-2':
    'Go forth, my heart, and seek delight in this fair summer season in the gifts of your God. If You are so lovely here upon this poor earth, what shall it be hereafter in the rich tent of heaven! Make room in me for Your Spirit, that I may become a good tree rooted in You. Amen.',
  'aengstlich-1':
    'Faithful God and Father, You see the restlessness of my anxious heart and know every care that threatens my peace and sleep. You have commanded us to cast all our anxieties upon You, for You care for us. Therefore I lay my future, my work, and my loved ones quietly into Your fatherly hands. Still the storm in my soul by Your sure Word. Amen.',
  'aengstlich-2':
    'Lord Jesus Christ, Rock of my salvation! My thoughts race to and fro, and my courage falters; yet Your Word stands unshaken. Help my unbelief, gird me with Your peace, and let me know that not a hair falls from my head apart from Your gracious will. Amen.',
  'traurig-1':
    'Merciful Savior Jesus Christ, You Yourself wept at the grave of Lazarus and know how heavily sorrow weighs upon the human heart. You do not despise my tears, but gather them in Your bottle. Be my light in this darkness, lift up my bowed spirit, and let me feel Your faithful presence above all grief. Amen.',
  'traurig-2':
    'Lord God, Comforter of all who mourn, when the earthly heart breaks and all human words fall silent, speak to my soul with Your gentle voice. Teach me to hope for the day when You will wipe away every tear and sorrow shall be no more. Amen.',
  'muede-1':
    'Lord Jesus, gentle and lowly in heart! My strength is spent and the burden of the day presses me down. I have no strength of my own left, except to flee to Your invitation. Receive my weariness, refresh body and soul like dry earth with Your rain of grace, and let me rest in Your goodness. Amen.',
  'muede-2':
    'Father in heaven, You neither slumber nor sleep. When I can go no further, You carry me and my burden. Grant me patient stillness and renewed breath through Your Holy Spirit. Amen.',
  'reumuettig-1':
    'Almighty God, merciful Father! I, a poor, miserable sinner, confess to You all my sins and iniquities with which I have ever offended You in thought, word, and deed. I am heartily sorry for them and sincerely repent of them; and I pray You of Your boundless mercy and for the sake of the innocent, bitter suffering and death of Your beloved Son Jesus Christ, to be gracious and merciful to me, forgive me all my sins, and grant me the power of Your Holy Spirit to amend my life. Amen.',
  'reumuettig-2':
    'Lord Jesus Christ, my righteousness and my peace! Not upon my own works nor my own contrition do I build my trust, but solely upon Your holy blood shed for me. Speak to my soul Your liberating word: "Take heart; your sins are forgiven!" Amen.',
  'friedvoll-1':
    'Holy, Triune God, before Your throne the noise of the world falls silent. In this hour I desire nothing but to be still before You, to ponder Your Word in my heart, and to rejoice in Your grace. Let my whole being be a temple of Your peace. Amen.',
  'friedvoll-2':
    'Lord God, Creator of heaven and earth, You richly and daily provide me with all that I need to support this body and life, out of pure fatherly, divine goodness and mercy, without any merit or worthiness in me. For all this it is my duty to thank and praise, serve and obey You. Amen.',
  'angefochten-1':
    'Almighty God and Father of our Lord Jesus Christ! The adversary and my own flesh fiercely assail me and seek to rob me of Your gracious comfort. Out of the depths I call to You: remember the promise of my Baptism! You have called me by name; I am Yours. Hold my heart fast to Your clear Word and ward off the evil one by the power of Christ’s cross. Amen.',
  'angefochten-2':
    'Lord Jesus, Victor over sin, death, and devil! Strengthen my weak faith when doubts arise. Let me never depart from the Gospel of Your grace, but overcome through Your truth unto a blessed end. Amen.',
  'essen-1':
    'The eyes of all wait upon You, O Lord, and You give them their food in due season. You open Your hand and satisfy the desire of every living thing. Lord God, heavenly Father, bless us and these Your gifts which we receive from Your bountiful goodness, through Jesus Christ, our Lord. Amen.',
  'essen-2':
    'Come, Lord Jesus, be our guest, and let these gifts to us be blest. Grant that we receive food and drink with thanksgiving and strength for body and life from Your fatherly hand. Amen.',
};

export const MYSTERY_SET_EN: Record<
  string,
  { title: string; days: string; mysteries: Array<{ title: string; scripture: string; fruit: string }> }
> = {
  joyful: {
    title: 'The Joyful Mysteries',
    days: 'Monday & Saturday',
    mysteries: [
      {
        title: 'The Promise of Emmanuel',
        scripture: 'Behold, the virgin shall conceive and bear a son, and they shall call his name Immanuel. (Isaiah 7:14; Matthew 1:23)',
        fruit: 'Humility & Faith in God’s Promise',
      },
      {
        title: 'The Song of Zechariah (Benedictus)',
        scripture: 'Blessed be the Lord God of Israel, for he has visited and redeemed his people through the tender mercy of our God. (Luke 1:68, 78)',
        fruit: 'Gratitude for the Light of the Gospel',
      },
      {
        title: 'The Nativity of Our Lord',
        scripture: 'Fear not, for behold, I bring you good news of great joy... unto you is born this day a Savior. (Luke 2:10–12)',
        fruit: 'Spiritual Poverty & Trust in God',
      },
      {
        title: 'The Presentation in the Temple',
        scripture: 'Lord, now you are letting your servant depart in peace... for my eyes have seen your salvation. (Luke 2:29–32)',
        fruit: 'Purity of Heart',
      },
      {
        title: 'The Finding of Jesus in the Temple',
        scripture: 'Did you not know that I must be in my Father’s house? (Luke 2:49)',
        fruit: 'Love for God’s Word',
      },
    ],
  },
  luminous: {
    title: 'The Luminous Mysteries',
    days: 'Thursday',
    mysteries: [
      {
        title: 'The Baptism of Jesus in the Jordan',
        scripture: 'This is my beloved Son, with whom I am well pleased. (Matthew 3:16–17)',
        fruit: 'Gratitude for Holy Baptism',
      },
      {
        title: 'The Wedding at Cana',
        scripture: 'Do whatever he tells you. (John 2:5, 11)',
        fruit: 'Trust in Christ’s Word',
      },
      {
        title: 'The Proclamation of the Kingdom',
        scripture: 'The time is fulfilled, and the kingdom of God is at hand; repent and believe in the gospel. (Mark 1:15)',
        fruit: 'Daily Repentance & Living Faith',
      },
      {
        title: 'The Transfiguration',
        scripture: 'His face shone like the sun... This is my beloved Son; listen to him! (Matthew 17:2, 5)',
        fruit: 'Spiritual Watchfulness',
      },
      {
        title: 'The Institution of the Lord’s Supper',
        scripture: 'This is my body, which is given for you. This cup is the new testament in my blood. (Luke 22:19–20)',
        fruit: 'Reverence for the Holy Sacrament',
      },
    ],
  },
  sorrowful: {
    title: 'The Sorrowful Mysteries',
    days: 'Tuesday & Friday',
    mysteries: [
      {
        title: 'The Agony in the Garden',
        scripture: 'Father, if you are willing, remove this cup from me. Nevertheless, not my will, but yours, be done. (Luke 22:42)',
        fruit: 'Submission to God’s Will',
      },
      {
        title: 'The Scourging at the Pillar',
        scripture: 'He was pierced for our transgressions... and with his wounds we are healed. (Isaiah 53:5)',
        fruit: 'Turning from Sin',
      },
      {
        title: 'The Crowning with Thorns',
        scripture: 'And twisting together a crown of thorns, they put it on his head. (Matthew 27:29)',
        fruit: 'Patience in Reproach',
      },
      {
        title: 'The Carrying of the Cross',
        scripture: 'If anyone would come after me, let him deny himself and take up his cross daily and follow me. (Luke 9:23)',
        fruit: 'Faithful Discipleship under the Cross',
      },
      {
        title: 'The Crucifixion and Death of Jesus',
        scripture: 'When Jesus had received the sour wine, he said, "It is finished," and he bowed his head and gave up his spirit. (John 19:30)',
        fruit: 'Gratitude for Finished Redemption',
      },
    ],
  },
  glorious: {
    title: 'The Glorious Mysteries',
    days: 'Wednesday & Sunday',
    mysteries: [
      {
        title: 'The Resurrection',
        scripture: 'He is not here, for he has risen, as he said. (Matthew 28:5–6)',
        fruit: 'Unshakeable Easter Hope',
      },
      {
        title: 'The Ascension',
        scripture: 'This Jesus, who was taken up from you into heaven, will come in the same way. (Acts 1:9, 11)',
        fruit: 'Longing for the Heavenly Homeland',
      },
      {
        title: 'The Descent of the Holy Spirit',
        scripture: 'And they were all filled with the Holy Spirit. (Acts 2:3–4)',
        fruit: 'Boldness in Confession & Prayer',
      },
      {
        title: 'The Communion of Saints in Glory',
        scripture: 'God will wipe away every tear from their eyes. (Revelation 21:3–4)',
        fruit: 'Comfort in Eternal Hope',
      },
      {
        title: 'Christ, King of Kings Forever',
        scripture: 'At the name of Jesus every knee should bow, in heaven and on earth and under the earth. (Philippians 2:9–11)',
        fruit: 'Adoration & Perseverance',
      },
    ],
  },
};

export const BOOK_SUMMARIES_EN: Record<string, { title: string; summary: string; keyQuotes: Record<string, string> }> = {
  'kleiner-katechismus': {
    title: 'The Small Catechism (1529)',
    summary:
      'The foundational handbook of the Lutheran faith for household devotion and instruction: The Ten Commandments, the Creed, the Lord’s Prayer, Baptism, Confession, and the Lord’s Supper.',
    keyQuotes: {
      'kk-vorrede':
        'Therefore I entreat you all for God’s sake, my dear sirs and brethren who are pastors or preachers, to devote yourselves heartily to your office.',
      'kk-gebote': 'We should fear, love, and trust in God above all things.',
      'kk-glaube':
        'I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord.',
      'kk-vaterunser':
        'With these words God tenderly invites us to believe that He is our true Father and that we are His true children.',
      'kk-sakramente': 'For where there is forgiveness of sins, there is also life and salvation.',
    },
  },
  'grosser-katechismus': {
    title: 'The Large Catechism (1529)',
    summary:
      'Luther’s deeper exposition of Christian doctrine, famous for the First Commandment ("Whatever you set your heart on and trust in, that is really your god") and his rich teaching on prayer.',
    keyQuotes: {
      'gk-vorrede':
        'I am also a doctor and preacher, yet I do as a child who is being taught the Catechism.',
      'gk-erstes-gebot':
        'Whatever you cling to and rely upon with your heart, that is properly your god.',
      'gk-gebet':
        'God not only commands us to pray, but also promises most surely that He will hear us.',
      'gk-sakrament':
        'Baptism is a daily garment for the Christian, in which he is always to walk.',
    },
  },
  'freiheit-christenmenschen': {
    title: 'On the Freedom of a Christian (1520)',
    summary:
      'Luther’s landmark treatise on Christian liberty: free from all law through faith, and servant to every neighbor through love.',
    keyQuotes: {
      'fc-thesen':
        'A Christian is a perfectly free lord of all, subject to none. A Christian is a perfectly dutiful servant of all, subject to all.',
      'fc-innerer-mensch':
        'The soul can do without everything except the Word of God; without the Word of God, nothing can help the soul.',
      'fc-wechsel':
        'Thus Christ takes the soul’s sin and death upon Himself and gives her in return His righteousness, life, and salvation.',
      'fc-liebe':
        'Good works do not make a good man, but a good man does good works.',
    },
  },
  'thesen-95': {
    title: 'The Ninety-Five Theses (1517)',
    summary:
      'The historic Wittenberg theses of October 31, 1517 on lifelong repentance, true mercy toward the poor, and the true treasure of the Church.',
    keyQuotes: {
      't95-busse':
        'When our Lord and Master Jesus Christ said, "Repent," he willed the entire life of believers to be one of repentance.',
      't95-ablass':
        'Christians are to be taught that he who gives to the poor or lends to the needy does a better deed than he who buys indulgences.',
      't95-schatz':
        'The true treasure of the church is the most holy gospel of the glory and grace of God.',
    },
  },
  betbuechlein: {
    title: 'A Little Prayer Book (1522)',
    summary:
      'Martin Luther’s first evangelical prayer book for laypeople, redirecting private devotion back to Scripture, the Commandments, Creed, and Lord’s Prayer.',
    keyQuotes: {
      'bb-unterricht':
        'It is not needful that prayer be long; but that it be frequent and fervent—on that everything depends.',
      'bb-segen':
        'Lord, teach us rightly to grasp Your Word, that we may be not hearers only, but doers.',
    },
  },
  'schmalkaldische-artikel': {
    title: 'The Smalcald Articles (1537)',
    summary:
      'Written during grave illness as Luther’s spiritual testament: his unyielding witness to justification by Christ alone and the nature of the true Church.',
    keyQuotes: {
      'sa-hauptartikel':
        'Nothing in this article can be yielded or surrendered, even though heaven and earth should fall.',
      'sa-kirche':
        'Thank God, a seven-year-old child knows what the Church is, namely, the holy believers and lambs who hear the voice of their Shepherd.',
    },
  },
  'augsburgisches-bekenntnis': {
    title: 'The Augsburg Confession (1530)',
    summary:
      'The foundational confessional charter of the Lutheran Church presented at Augsburg, centered on Article IV: Justification by grace alone through faith in Christ.',
    keyQuotes: {
      'ca-art1':
        'There is one divine essence which is called and which is God, and yet there are three persons in this same divine essence: Father, Son, and Holy Spirit.',
      'ca-art4':
        'We cannot obtain forgiveness of sin and righteousness before God by our own merits, works, or satisfactions, but receive them by grace for Christ’s sake through faith.',
      'ca-art7':
        'For the true unity of the Church it is enough to agree concerning the teaching of the Gospel and the administration of the Sacraments.',
    },
  },
  'vom-unfreien-willen': {
    title: 'The Bondage of the Will (1525)',
    summary:
      'Martin Luther’s profound theological treatise assuring the troubled conscience that salvation rests securely in God’s merciful hand, not human wavering.',
    keyQuotes: {
      'sa-gewissheit':
        'The Holy Spirit is no Skeptic, and it is not doubts or mere opinions that He has written on our hearts, but assertions surer and more certain than life itself.',
      'sa-trost':
        'Even if free choice could be given to me, I would not want it; for God has taken my salvation out of my own control and placed it safely under His.',
    },
  },
  'an-den-christlichen-adel': {
    title: 'To the Christian Nobility (1520)',
    summary:
      'One of Luther’s three great 1520 Reformation treatises proclaiming the priesthood of all baptized believers and Christian vocation in daily work.',
    keyQuotes: {
      'adel-priestertum':
        'All Christians are truly of the spiritual estate, and there is no difference among them except that of office alone.',
      'adel-alltag':
        'A humble day-laborer or household mother walking in faith does greater works than all outward ceremonies without faith.',
    },
  },
  'vom-abendmahl-christi': {
    title: 'Confession Concerning Christ’s Supper (1528)',
    summary:
      'Luther’s resolute defense of the Real Presence in the Lord’s Supper together with his personal testament of faith.',
    keyQuotes: {
      'ac-worte':
        'It stands written: "Take, eat, this is my body." We will not be turned aside from the clear words of Christ by human speculation.',
      'ac-bekenntnis':
        'I know that I cannot build upon my own works, but solely upon Jesus Christ, my Lord, who died for me.',
    },
  },
  konkordienformel: {
    title: 'The Formula of Concord · Epitome (1577)',
    summary:
      'The crowning confession of the Book of Concord establishing Holy Scripture alone as the sole rule and norm, and clearly distinguishing Law and Gospel.',
    keyQuotes: {
      'kf-schrift':
        'We believe, teach, and confess that the sole rule and standard according to which all dogmas together with all teachers should be judged are the prophetic and apostolic Scriptures of the Old and New Testaments alone.',
      'kf-gesetz-evangelium':
        'The Law shows us our sin and God’s wrath; the Gospel proclaims pure grace and comfort in Christ.',
    },
  },
  'wahres-christentum': {
    title: 'True Christianity & Garden of Paradise (1605)',
    summary:
      'Johann Arndt’s classic Lutheran devotional treasury showing how living faith in Christ bears daily fruit in prayer, humility, and love.',
    keyQuotes: {
      'wc-herz':
        'True Christianity does not consist in words alone or outward show, but in living faith active through love.',
      'wc-gebet':
        'Prayer is nothing else than a childlike lifting up of the heart to God in every distress and joy.',
    },
  },
};
