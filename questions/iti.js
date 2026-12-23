// ITI level questions. Har question ek object hai.
// diff: easy | medium | hard   a: sahi option ka number (0=A, 1=B, 2=C, 3=D)
// d: diagram ka naam (ohm, series, parallel, transformer, star, delta, rc) ya khaali ""
// Naya question aakhir me add karo (id ka number agle number par).
window.QUIZ_ITI = [
  {
    id: "iti-001",
    diff: "easy",
    q: {
      en: "A 10 Ω resistor is connected across a 230 V supply. What is the current?",
      hi: "10 Ω के प्रतिरोध को 230 V सप्लाई से जोड़ा गया है। धारा कितनी होगी?",
    },
    o: {
      en: ["2.3 A", "23 A", "230 A", "0.043 A"],
      hi: ["2.3 A", "23 A", "230 A", "0.043 A"],
    },
    a: 1,
    x: {
      en: "I = V ÷ R = 230 ÷ 10 = 23 A.",
      hi: "I = V ÷ R = 230 ÷ 10 = 23 A।",
    },
    d: "",
  },
  {
    id: "iti-002",
    diff: "easy",
    q: {
      en: "The unit of electrical resistance is:",
      hi: "विद्युत प्रतिरोध की इकाई क्या है?",
    },
    o: {
      en: ["Ampere", "Volt", "Ohm", "Watt"],
      hi: ["एम्पियर", "वोल्ट", "ओम", "वॉट"],
    },
    a: 2,
    x: {
      en: "Resistance is measured in ohm (Ω).",
      hi: "प्रतिरोध को ओम (Ω) में मापा जाता है।",
    },
    d: "",
  },
  {
    id: "iti-003",
    diff: "easy",
    q: {
      en: "Resistors 10 Ω, 20 Ω and 30 Ω are connected in series. Total resistance is:",
      hi: "तीन प्रतिरोध 10 Ω, 20 Ω और 30 Ω श्रेणी (series) में जुड़े हैं। कुल प्रतिरोध है:",
    },
    o: {
      en: ["11.1 Ω", "20 Ω", "60 Ω", "6 Ω"],
      hi: ["11.1 Ω", "20 Ω", "60 Ω", "6 Ω"],
    },
    a: 2,
    x: {
      en: "In series, R = R1 + R2 + R3 = 60 Ω.",
      hi: "श्रेणी में R = R1 + R2 + R3 = 60 Ω।",
    },
    d: "series",
  },
  {
    id: "iti-004",
    diff: "easy",
    q: {
      en: "Resistors 6 Ω and 3 Ω are connected in parallel. Equivalent resistance is:",
      hi: "6 Ω और 3 Ω के दो प्रतिरोध समानांतर (parallel) में हैं। तुल्य प्रतिरोध है:",
    },
    o: {
      en: ["9 Ω", "2 Ω", "0.5 Ω", "18 Ω"],
      hi: ["9 Ω", "2 Ω", "0.5 Ω", "18 Ω"],
    },
    a: 1,
    x: {
      en: "1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω.",
      hi: "1/R = 1/6 + 1/3 = 1/2, इसलिए R = 2 Ω।",
    },
    d: "parallel",
  },
  {
    id: "iti-005",
    diff: "easy",
    q: {
      en: "Which device protects a circuit from overcurrent by melting?",
      hi: "कौन-सा उपकरण ओवरकरंट होने पर पिघलकर सर्किट की रक्षा करता है?",
    },
    o: {
      en: ["Fuse", "Switch", "Earth wire", "Voltmeter"],
      hi: ["फ्यूज", "स्विच", "अर्थ तार", "वोल्टमीटर"],
    },
    a: 0,
    x: {
      en: "A fuse has a thin wire that melts when current is too high.",
      hi: "फ्यूज में एक पतला तार होता है जो अधिक धारा से पिघल जाता है।",
    },
    d: "",
  },
  {
    id: "iti-006",
    diff: "easy",
    q: {
      en: "In Indian wiring colour code, the earth wire is usually:",
      hi: "भारतीय वायरिंग कलर कोड में अर्थ (earth) तार आम तौर पर किस रंग का होता है?",
    },
    o: {
      en: ["Red", "Black", "Green", "White"],
      hi: ["लाल", "काला", "हरा", "सफ़ेद"],
    },
    a: 2,
    x: {
      en: "Earth = green, phase (live) = red, neutral = black.",
      hi: "अर्थ = हरा, फेज (लाइव) = लाल, न्यूट्रल = काला।",
    },
    d: "",
  },
  {
    id: "iti-007",
    diff: "easy",
    q: {
      en: "In Indian standard wiring, the live (phase) wire colour is:",
      hi: "भारतीय मानक वायरिंग में लाइव (फेज) तार का रंग होता है:",
    },
    o: {
      en: ["Black", "Red", "Green", "Blue"],
      hi: ["काला", "लाल", "हरा", "नीला"],
    },
    a: 1,
    x: {
      en: "Red is used for the phase (live) conductor.",
      hi: "फेज (लाइव) तार के लिए लाल रंग इस्तेमाल होता है।",
    },
    d: "",
  },
  {
    id: "iti-008",
    diff: "easy",
    q: {
      en: "The neutral wire colour (Indian standard) is usually:",
      hi: "भारतीय मानक में न्यूट्रल तार का रंग आम तौर पर होता है:",
    },
    o: {
      en: ["Black", "Yellow", "Brown", "Grey"],
      hi: ["काला", "पीला", "भूरा", "स्लेटी"],
    },
    a: 0,
    x: {
      en: "Neutral is black.",
      hi: "न्यूट्रल तार काला होता है।",
    },
    d: "",
  },
  {
    id: "iti-009",
    diff: "easy",
    q: {
      en: "A 12 V battery is connected to a 4 Ω resistor. The current is:",
      hi: "12 V बैटरी को 4 Ω प्रतिरोध से जोड़ा गया है। धारा है:",
    },
    o: {
      en: ["3 A", "48 A", "0.33 A", "8 A"],
      hi: ["3 A", "48 A", "0.33 A", "8 A"],
    },
    a: 0,
    x: {
      en: "I = V ÷ R = 12 ÷ 4 = 3 A.",
      hi: "I = V ÷ R = 12 ÷ 4 = 3 A।",
    },
    d: "ohm",
  },
  {
    id: "iti-010",
    diff: "easy",
    q: {
      en: "A 100 W bulb runs for 5 hours. Energy used is:",
      hi: "100 W का बल्ब 5 घंटे चलता है। खपत ऊर्जा है:",
    },
    o: {
      en: ["500 Wh (0.5 kWh)", "20 Wh", "100 kWh", "5 kWh"],
      hi: ["500 Wh (0.5 kWh)", "20 Wh", "100 kWh", "5 kWh"],
    },
    a: 0,
    x: {
      en: "Energy = 100 W × 5 h = 500 Wh = 0.5 kWh.",
      hi: "ऊर्जा = 100 W × 5 h = 500 Wh = 0.5 kWh।",
    },
    d: "",
  },
  {
    id: "iti-011",
    diff: "medium",
    q: {
      en: "One unit of electricity on the bill equals:",
      hi: "बिजली बिल की 1 यूनिट बराबर है:",
    },
    o: {
      en: ["1 watt-hour", "1 kilowatt-hour", "1 kilowatt", "1 joule"],
      hi: ["1 वाट-घंटा", "1 किलोवाट-घंटा", "1 किलोवाट", "1 जूल"],
    },
    a: 1,
    x: {
      en: "1 unit = 1 kWh.",
      hi: "1 यूनिट = 1 kWh।",
    },
    d: "",
  },
  {
    id: "iti-012",
    diff: "medium",
    q: {
      en: "The main purpose of earthing is to:",
      hi: "अर्थिंग (earthing) का मुख्य उद्देश्य है:",
    },
    o: {
      en: [
        "Increase voltage",
        "Protect from electric shock",
        "Save energy",
        "Increase current",
      ],
      hi: [
        "वोल्टेज बढ़ाना",
        "बिजली के झटके से बचाव",
        "ऊर्जा बचाना",
        "धारा बढ़ाना",
      ],
    },
    a: 1,
    x: {
      en: "Earthing gives a low-resistance path for fault current.",
      hi: "अर्थिंग फॉल्ट करंट को ज़मीन तक कम प्रतिरोध वाला रास्ता देती है।",
    },
    d: "",
  },
  {
    id: "iti-013",
    diff: "medium",
    q: {
      en: "Which of these is the best conductor?",
      hi: "इनमें सबसे अच्छा चालक (conductor) कौन-सा है?",
    },
    o: {
      en: ["Rubber", "Wood", "Copper", "Glass"],
      hi: ["रबर", "लकड़ी", "तांबा", "काँच"],
    },
    a: 2,
    x: {
      en: "Copper has low resistivity.",
      hi: "तांबे की प्रतिरोधकता कम होती है।",
    },
    d: "",
  },
  {
    id: "iti-014",
    diff: "medium",
    q: {
      en: "A transformer works on which principle?",
      hi: "ट्रांसफॉर्मर किस सिद्धांत पर काम करता है?",
    },
    o: {
      en: [
        "Self induction",
        "Mutual induction",
        "Electrolysis",
        "Thermal effect",
      ],
      hi: ["स्वप्रेरण", "अन्योन्य प्रेरण", "विद्युत-अपघटन", "ऊष्मीय प्रभाव"],
    },
    a: 1,
    x: {
      en: "A transformer uses mutual induction between two coils.",
      hi: "ट्रांसफॉर्मर दो कॉइल के बीच अन्योन्य प्रेरण से काम करता है।",
    },
    d: "",
  },
  {
    id: "iti-015",
    diff: "medium",
    q: {
      en: "In a step-down transformer, the secondary voltage is:",
      hi: "स्टेप-डाउन ट्रांसफॉर्मर में सेकेंडरी वोल्टेज होता है:",
    },
    o: {
      en: ["Higher than primary", "Lower than primary", "Always equal", "Zero"],
      hi: ["प्राइमरी से अधिक", "प्राइमरी से कम", "हमेशा बराबर", "शून्य"],
    },
    a: 1,
    x: {
      en: "Step-down means the output voltage is less than the input.",
      hi: "स्टेप-डाउन में आउटपुट वोल्टेज इनपुट से कम होता है।",
    },
    d: "transformer",
  },
  {
    id: "iti-016",
    diff: "medium",
    q: {
      en: "The nominal voltage of one lead-acid cell is:",
      hi: "एक लेड-एसिड सेल का नॉमिनल वोल्टेज है:",
    },
    o: {
      en: ["1.5 V", "2 V", "12 V", "9 V"],
      hi: ["1.5 V", "2 V", "12 V", "9 V"],
    },
    a: 1,
    x: {
      en: "Each lead-acid cell gives about 2 V.",
      hi: "प्रति लेड-एसिड सेल लगभग 2 V देता है।",
    },
    d: "",
  },
  {
    id: "iti-017",
    diff: "medium",
    q: {
      en: "The main advantage of an MCB over a fuse is:",
      hi: "फ्यूज की तुलना में MCB का मुख्य फायदा है:",
    },
    o: {
      en: [
        "It can be reset and used again",
        "It is cheaper",
        "It has no contacts",
        "It uses copper wire",
      ],
      hi: [
        "इसे रीसेट करके दोबारा चला सकते हैं",
        "यह सस्ता है",
        "इसमें कॉन्टैक्ट नहीं होते",
        "इसमें तांबे का तार होता है",
      ],
    },
    a: 0,
    x: {
      en: "An MCB trips and can be switched on again; a fuse must be replaced.",
      hi: "MCB ट्रिप होकर फिर चालू हो सकता है, फ्यूज को बदलना पड़ता है।",
    },
    d: "",
  },
  {
    id: "iti-018",
    diff: "medium",
    q: {
      en: "The standard supply frequency in India is:",
      hi: "भारत में मानक सप्लाई आवृत्ति (frequency) है:",
    },
    o: {
      en: ["50 Hz", "60 Hz", "100 Hz", "25 Hz"],
      hi: ["50 Hz", "60 Hz", "100 Hz", "25 Hz"],
    },
    a: 0,
    x: {
      en: "India uses 50 Hz.",
      hi: "भारत में 50 Hz।",
    },
    d: "",
  },
  {
    id: "iti-019",
    diff: "medium",
    q: {
      en: "The line voltage of a 3-phase LT supply in India is:",
      hi: "भारत में 3-फेज LT सप्लाई का लाइन वोल्टेज है:",
    },
    o: {
      en: ["230 V", "415 V", "11 kV", "440 V"],
      hi: ["230 V", "415 V", "11 kV", "440 V"],
    },
    a: 1,
    x: {
      en: "LT 3-phase line voltage is 415 V.",
      hi: "LT 3-फेज लाइन वोल्टेज 415 V होता है।",
    },
    d: "",
  },
  {
    id: "iti-020",
    diff: "medium",
    q: {
      en: "In a star connection, line voltage is ___ times the phase voltage.",
      hi: "स्टार कनेक्शन में लाइन वोल्टेज, फेज वोल्टेज का ___ गुना होता है।",
    },
    o: {
      en: ["1", "√3", "2", "1/√3"],
      hi: ["1", "√3", "2", "1/√3"],
    },
    a: 1,
    x: {
      en: "VL = √3 × VPH in star connection.",
      hi: "स्टार कनेक्शन में VL = √3 × VPH।",
    },
    d: "star",
  },
  {
    id: "iti-021",
    diff: "easy",
    q: {
      en: "In an external circuit, electrons flow from:",
      hi: "बाहरी सर्किट में इलेक्ट्रॉन किस ओर बहते हैं?",
    },
    o: {
      en: [
        "Negative to positive terminal",
        "Positive to negative terminal",
        "In both directions",
        "They do not flow",
      ],
      hi: [
        "नेगेटिव से पॉजिटिव टर्मिनल की ओर",
        "पॉजिटिव से नेगेटिव टर्मिनल की ओर",
        "दोनों दिशाओं में",
        "बिल्कुल नहीं बहते",
      ],
    },
    a: 0,
    x: {
      en: "Electrons carry negative charge, so they move from the negative to the positive terminal. Conventional current is the opposite direction.",
      hi: "इलेक्ट्रॉन पर ऋणात्मक आवेश होता है, इसलिए वे नेगेटिव से पॉजिटिव टर्मिनल की ओर जाते हैं। परंपरागत धारा इसकी उल्टी दिशा में मानी जाती है।",
    },
    d: "",
  },
  {
    id: "iti-022",
    diff: "easy",
    q: {
      en: "The unit of electric charge is:",
      hi: "विद्युत आवेश (charge) की इकाई है:",
    },
    o: {
      en: ["Joule", "Coulomb", "Farad", "Henry"],
      hi: ["जूल", "कूलॉम", "फैराड", "हेनरी"],
    },
    a: 1,
    x: {
      en: "Electric charge is measured in coulomb (C).",
      hi: "विद्युत आवेश को कूलॉम (C) में मापा जाता है।",
    },
    d: "",
  },
  {
    id: "iti-023",
    diff: "easy",
    q: {
      en: "The unit of capacitance is:",
      hi: "धारिता (capacitance) की इकाई है:",
    },
    o: {
      en: ["Henry", "Tesla", "Farad", "Weber"],
      hi: ["हेनरी", "टेसला", "फैराड", "वेबर"],
    },
    a: 2,
    x: {
      en: "Capacitance is measured in farad (F).",
      hi: "धारिता को फैराड (F) में मापा जाता है।",
    },
    d: "",
  },
  {
    id: "iti-024",
    diff: "easy",
    q: {
      en: "The unit of inductance is:",
      hi: "इंडक्टेंस (inductance) की इकाई है:",
    },
    o: {
      en: ["Farad", "Henry", "Ohm", "Weber"],
      hi: ["फैराड", "हेनरी", "ओम", "वेबर"],
    },
    a: 1,
    x: {
      en: "Inductance is measured in henry (H).",
      hi: "इंडक्टेंस को हेनरी (H) में मापा जाता है।",
    },
    d: "",
  },
  {
    id: "iti-025",
    diff: "easy",
    q: {
      en: "The unit of frequency is:",
      hi: "आवृत्ति (frequency) की इकाई है:",
    },
    o: {
      en: ["Hertz", "Ohm", "Volt", "Watt"],
      hi: ["हर्ट्ज़", "ओम", "वोल्ट", "वॉट"],
    },
    a: 0,
    x: {
      en: "Frequency is cycles per second, measured in hertz (Hz).",
      hi: "आवृत्ति प्रति सेकंड चक्र है, जिसे हर्ट्ज़ (Hz) में मापा जाता है।",
    },
    d: "",
  },
  {
    id: "iti-026",
    diff: "easy",
    q: {
      en: "Which material is an insulator?",
      hi: "इनमें से कौन-सा पदार्थ इंसुलेटर है?",
    },
    o: {
      en: ["Copper", "Aluminium", "PVC", "Iron"],
      hi: ["तांबा", "एल्युमिनियम", "PVC", "लोहा"],
    },
    a: 2,
    x: {
      en: "PVC does not conduct electricity easily, so it is used as insulation. Metals are conductors.",
      hi: "PVC बिजली को आसानी से नहीं चलाता, इसलिए इंसुलेशन में इस्तेमाल होता है। धातुएं चालक होती हैं।",
    },
    d: "",
  },
  {
    id: "iti-027",
    diff: "easy",
    q: {
      en: "When batteries are connected in series, the total:",
      hi: "बैटरियों को श्रेणी (series) में जोड़ने पर कुल:",
    },
    o: {
      en: [
        "Current increases",
        "Voltage increases",
        "Resistance becomes zero",
        "Frequency increases",
      ],
      hi: [
        "करंट बढ़ता है",
        "वोल्टेज बढ़ता है",
        "प्रतिरोध शून्य हो जाता है",
        "आवृत्ति बढ़ती है",
      ],
    },
    a: 1,
    x: {
      en: "In series, the voltages add up while the current capacity stays the same.",
      hi: "श्रेणी में वोल्टेज जुड़ते हैं, जबकि करंट क्षमता वही रहती है।",
    },
    d: "",
  },
  {
    id: "iti-028",
    diff: "easy",
    q: {
      en: "Two 12 V batteries of equal capacity connected in parallel give:",
      hi: "समान क्षमता की दो 12 V बैटरी समानांतर (parallel) में जोड़ने पर:",
    },
    o: {
      en: ["24 V", "12 V", "6 V", "0 V"],
      hi: ["24 V", "12 V", "6 V", "0 V"],
    },
    a: 1,
    x: {
      en: "In parallel, the voltage stays the same (12 V) and the current capacity increases.",
      hi: "समानांतर में वोल्टेज वही रहता है (12 V), और करंट क्षमता बढ़ती है।",
    },
    d: "",
  },
  {
    id: "iti-029",
    diff: "easy",
    q: {
      en: "MCB stands for:",
      hi: "MCB का पूरा नाम है:",
    },
    o: {
      en: [
        "Main Circuit Board",
        "Miniature Circuit Breaker",
        "Metal Current Breaker",
        "Multi Core Battery",
      ],
      hi: [
        "मेन सर्किट बोर्ड",
        "मिनिएचर सर्किट ब्रेकर",
        "मेटल करंट ब्रेकर",
        "मल्टी कोर बैटरी",
      ],
    },
    a: 1,
    x: {
      en: "MCB means Miniature Circuit Breaker.",
      hi: "MCB का मतलब है मिनिएचर सर्किट ब्रेकर।",
    },
    d: "",
  },
  {
    id: "iti-030",
    diff: "easy",
    q: {
      en: "An ELCB is used to protect against:",
      hi: "ELCB किससे सुरक्षा के लिए लगाया जाता है?",
    },
    o: {
      en: [
        "Overload only",
        "Earth leakage (electric shock)",
        "Short circuit only",
        "Voltage surge only",
      ],
      hi: [
        "केवल ओवरलोड",
        "अर्थ लीकेज (बिजली का झटका)",
        "केवल शॉर्ट सर्किट",
        "केवल वोल्टेज सर्ज",
      ],
    },
    a: 1,
    x: {
      en: "ELCB trips when current leaks to earth, which protects people from shock.",
      hi: "ELCB तब ट्रिप होता है जब करंट अर्थ की ओर लीक होता है, इससे लोगों को झटके से बचाव होता है।",
    },
    d: "",
  },
  {
    id: "iti-031",
    diff: "medium",
    q: {
      en: "A 60 W bulb runs on 220 V. The current drawn is:",
      hi: "60 W का बल्ब 220 V पर चलता है। ली गई धारा है:",
    },
    o: {
      en: ["0.27 A", "3.67 A", "13200 A", "0.0027 A"],
      hi: ["0.27 A", "3.67 A", "13200 A", "0.0027 A"],
    },
    a: 0,
    x: {
      en: "I = P ÷ V = 60 ÷ 220 = 0.27 A.",
      hi: "I = P ÷ V = 60 ÷ 220 = 0.27 A।",
    },
    d: "",
  },
  {
    id: "iti-032",
    diff: "medium",
    q: {
      en: "Three 6 Ω resistors are connected in parallel. The equivalent resistance is:",
      hi: "तीन 6 Ω प्रतिरोध समानांतर में जुड़े हैं। तुल्य प्रतिरोध है:",
    },
    o: {
      en: ["18 Ω", "2 Ω", "6 Ω", "0.5 Ω"],
      hi: ["18 Ω", "2 Ω", "6 Ω", "0.5 Ω"],
    },
    a: 1,
    x: {
      en: "1/R = 1/6 + 1/6 + 1/6 = 1/2, so R = 2 Ω.",
      hi: "1/R = 1/6 + 1/6 + 1/6 = 1/2, इसलिए R = 2 Ω।",
    },
    d: "",
  },
  {
    id: "iti-033",
    diff: "medium",
    q: {
      en: "A 16 V supply is connected to 4 Ω and 12 Ω in series. The current is:",
      hi: "16 V सप्लाई को 4 Ω और 12 Ω श्रेणी में जोड़ा गया है। धारा है:",
    },
    o: {
      en: ["1 A", "4 A", "0.25 A", "2 A"],
      hi: ["1 A", "4 A", "0.25 A", "2 A"],
    },
    a: 0,
    x: {
      en: "Total R = 4 + 12 = 16 Ω. I = 16 ÷ 16 = 1 A.",
      hi: "कुल R = 4 + 12 = 16 Ω. I = 16 ÷ 16 = 1 A।",
    },
    d: "",
  },
  {
    id: "iti-034",
    diff: "medium",
    q: {
      en: "Standard voltage between line and neutral in a single-phase house supply in India is:",
      hi: "भारत में एकल-फेज घरेलू सप्लाई में लाइन और न्यूट्रल के बीच मानक वोल्टेज है:",
    },
    o: {
      en: ["110 V", "230 V", "415 V", "440 V"],
      hi: ["110 V", "230 V", "415 V", "440 V"],
    },
    a: 1,
    x: {
      en: "Single-phase supply is 230 V line to neutral. 415 V is line to line.",
      hi: "एकल-फेज सप्लाई लाइन से न्यूट्रल 230 V है। 415 V लाइन से लाइन है।",
    },
    d: "",
  },
  {
    id: "iti-035",
    diff: "medium",
    q: {
      en: "The size of a wire is mainly selected based on its:",
      hi: "तार का साइज मुख्य रूप से किस आधार पर चुना जाता है?",
    },
    o: {
      en: [
        "Colour of insulation",
        "Current carrying capacity",
        "Only the length",
        "Only the frequency",
      ],
      hi: ["इंसुलेशन का रंग", "करंट वहन क्षमता", "केवल लंबाई", "केवल आवृत्ति"],
    },
    a: 1,
    x: {
      en: "The wire must carry the load current without overheating.",
      hi: "तार को ज़्यादा गर्म हुए बिना लोड करंट वहन करना चाहिए।",
    },
    d: "",
  },
  {
    id: "iti-036",
    diff: "medium",
    q: {
      en: "For good earthing, the earth electrode resistance should be:",
      hi: "अच्छी अर्थिंग के लिए अर्थ इलेक्ट्रोड का प्रतिरोध कैसा होना चाहिए?",
    },
    o: {
      en: ["High", "Low", "Zero is not needed at all", "Infinite"],
      hi: ["ज़्यादा", "कम", "शून्य होना ज़रूरी नहीं है", "अनंत"],
    },
    a: 1,
    x: {
      en: "Low earth resistance allows fault current to flow to earth easily.",
      hi: "कम अर्थ प्रतिरोध से फॉल्ट करंट आसानी से ज़मीन तक जाता है।",
    },
    d: "",
  },
  {
    id: "iti-037",
    diff: "medium",
    q: {
      en: "A 3.5 kW heater runs on 230 V. The correct fuse rating is:",
      hi: "3.5 kW हीटर 230 V पर चलता है। सही फ्यूज रेटिंग है:",
    },
    o: {
      en: ["6 A", "16 A", "32 A", "63 A"],
      hi: ["6 A", "16 A", "32 A", "63 A"],
    },
    a: 1,
    x: {
      en: "I = 3500 ÷ 230 ≈ 15.2 A, so a 16 A fuse is suitable.",
      hi: "I = 3500 ÷ 230 ≈ 15.2 A, इसलिए 16 A फ्यूज उपयुक्त है।",
    },
    d: "",
  },
  {
    id: "iti-038",
    diff: "medium",
    q: {
      en: "A 2 kW load at power factor 0.8 has an apparent power of:",
      hi: "0.8 पावर फैक्टर पर 2 kW लोड की आभासी शक्ति (apparent power) है:",
    },
    o: {
      en: ["1.6 kVA", "2.5 kVA", "2.0 kVA", "0.8 kVA"],
      hi: ["1.6 kVA", "2.5 kVA", "2.0 kVA", "0.8 kVA"],
    },
    a: 1,
    x: {
      en: "kVA = kW ÷ pf = 2 ÷ 0.8 = 2.5 kVA.",
      hi: "kVA = kW ÷ pf = 2 ÷ 0.8 = 2.5 kVA।",
    },
    d: "",
  },
  {
    id: "iti-039",
    diff: "medium",
    q: {
      en: "An ammeter to measure current is connected:",
      hi: "धारा मापने के लिए एमीटर को जोड़ा जाता है:",
    },
    o: {
      en: [
        "In parallel with the load",
        "In series with the load",
        "Across the supply only",
        "Across the earth",
      ],
      hi: [
        "लोड के समानांतर",
        "लोड के श्रेणी में",
        "केवल सप्लाई के आर-पार",
        "अर्थ के आर-पार",
      ],
    },
    a: 1,
    x: {
      en: "An ammeter has very low resistance and must be connected in series.",
      hi: "एमीटर का प्रतिरोध बहुत कम होता है, इसलिए उसे श्रेणी में जोड़ते हैं।",
    },
    d: "",
  },
  {
    id: "iti-040",
    diff: "medium",
    q: {
      en: "A voltmeter to measure voltage is connected:",
      hi: "वोल्टेज मापने के लिए वोल्टमीटर को जोड़ा जाता है:",
    },
    o: {
      en: [
        "In series",
        "In parallel across the component",
        "In series with the supply",
        "In any way",
      ],
      hi: [
        "श्रेणी में",
        "घटक के समानांतर (आर-पार)",
        "सप्लाई के साथ श्रेणी में",
        "किसी भी तरह से",
      ],
    },
    a: 1,
    x: {
      en: "A voltmeter has high resistance and is connected in parallel.",
      hi: "वोल्टमीटर का प्रतिरोध ज़्यादा होता है, इसलिए उसे समानांतर में जोड़ते हैं।",
    },
    d: "",
  },
  {
    id: "iti-041",
    diff: "hard",
    q: {
      en: "A 3 Ω resistor and a 4 Ω inductive reactance are in series. The impedance is:",
      hi: "3 Ω प्रतिरोध और 4 Ω इंडक्टिव रिएक्टेंस श्रेणी में हैं। इम्पीडेंस है:",
    },
    o: {
      en: ["7 Ω", "5 Ω", "1 Ω", "12 Ω"],
      hi: ["7 Ω", "5 Ω", "1 Ω", "12 Ω"],
    },
    a: 1,
    x: {
      en: "Z = √(R² + XL²) = √(9 + 16) = 5 Ω.",
      hi: "Z = √(R² + XL²) = √(9 + 16) = 5 Ω।",
    },
    d: "",
  },
  {
    id: "iti-042",
    diff: "hard",
    q: {
      en: "In the same circuit (R = 3 Ω, XL = 4 Ω), the power factor is:",
      hi: "उसी सर्किट (R = 3 Ω, XL = 4 Ω) में पावर फैक्टर है:",
    },
    o: {
      en: ["0.6 lagging", "0.8 leading", "0.75 lagging", "0.5 lagging"],
      hi: ["0.6 लैगिंग", "0.8 लीडिंग", "0.75 लैगिंग", "0.5 लैगिंग"],
    },
    a: 0,
    x: {
      en: "pf = R ÷ Z = 3 ÷ 5 = 0.6, and inductive load gives lagging pf.",
      hi: "pf = R ÷ Z = 3 ÷ 5 = 0.6, इंडक्टिव लोड से पावर फैक्टर लैगिंग होता है।",
    },
    d: "",
  },
  {
    id: "iti-043",
    diff: "hard",
    q: {
      en: "A balanced 3-phase load of 10 kW at pf 0.8 on 415 V supply draws a line current of about:",
      hi: "415 V सप्लाई पर 10 kW, 0.8 pf का संतुलित 3-फेज लोड लगभग कितनी लाइन धारा लेगा?",
    },
    o: {
      en: ["17.4 A", "10 A", "30 A", "5.8 A"],
      hi: ["17.4 A", "10 A", "30 A", "5.8 A"],
    },
    a: 0,
    x: {
      en: "IL = P ÷ (√3 × VL × pf) = 10000 ÷ (1.732 × 415 × 0.8) ≈ 17.4 A.",
      hi: "IL = P ÷ (√3 × VL × pf) = 10000 ÷ (1.732 × 415 × 0.8) ≈ 17.4 A।",
    },
    d: "star",
  },
  {
    id: "iti-044",
    diff: "hard",
    q: {
      en: "A 5 kW heater runs on 230 V (pf = 1). The current drawn is about:",
      hi: "5 kW हीटर 230 V पर चलता है (pf = 1)। ली गई धारा लगभग है:",
    },
    o: {
      en: ["21.7 A", "5 A", "0.02 A", "1150 A"],
      hi: ["21.7 A", "5 A", "0.02 A", "1150 A"],
    },
    a: 0,
    x: {
      en: "I = P ÷ V = 5000 ÷ 230 ≈ 21.7 A.",
      hi: "I = P ÷ V = 5000 ÷ 230 ≈ 21.7 A।",
    },
    d: "",
  },
  {
    id: "iti-045",
    diff: "hard",
    q: {
      en: "Voltage drop in a 1-phase copper cable: L = 50 m, I = 20 A, area = 4 mm². The drop is:",
      hi: "1-फेज कॉपर केबल में वोल्टेज ड्रॉप: L = 50 m, I = 20 A, क्षेत्रफल = 4 mm²। ड्रॉप है:",
    },
    o: {
      en: ["8.75 V", "0.875 V", "87.5 V", "2.5 V"],
      hi: ["8.75 V", "0.875 V", "87.5 V", "2.5 V"],
    },
    a: 0,
    x: {
      en: "Vd = 2 × L × I × ρ ÷ A = 2 × 50 × 20 × 0.0175 ÷ 4 = 8.75 V.",
      hi: "Vd = 2 × L × I × ρ ÷ A = 2 × 50 × 20 × 0.0175 ÷ 4 = 8.75 V।",
    },
    d: "",
  },
  {
    id: "iti-046",
    diff: "hard",
    q: {
      en: "A transformer steps 11000 V down to 415 V. The voltage ratio is about:",
      hi: "एक ट्रांसफॉर्मर 11000 V को 415 V में बदलता है। वोल्टेज अनुपात लगभग है:",
    },
    o: {
      en: ["26.5 : 1", "1 : 26.5", "415 : 11000", "10 : 1"],
      hi: ["26.5 : 1", "1 : 26.5", "415 : 11000", "10 : 1"],
    },
    a: 0,
    x: {
      en: "Ratio = 11000 ÷ 415 ≈ 26.5 : 1.",
      hi: "अनुपात = 11000 ÷ 415 ≈ 26.5 : 1।",
    },
    d: "",
  },
  {
    id: "iti-047",
    diff: "hard",
    q: {
      en: "A 1 kW heater runs 3 hours a day for 30 days. The energy used is:",
      hi: "1 kW हीटर रोज़ 3 घंटे, 30 दिन चलता है। खपत ऊर्जा है:",
    },
    o: {
      en: ["3 units", "30 units", "90 units", "900 units"],
      hi: ["3 यूनिट", "30 यूनिट", "90 यूनिट", "900 यूनिट"],
    },
    a: 2,
    x: {
      en: "Energy = 1 kW × 3 h × 30 = 90 kWh = 90 units.",
      hi: "ऊर्जा = 1 kW × 3 h × 30 = 90 kWh = 90 यूनिट।",
    },
    d: "",
  },
  {
    id: "iti-048",
    diff: "hard",
    q: {
      en: "Capacitors of 10 µF and 20 µF are connected in series. The equivalent capacitance is:",
      hi: "10 µF और 20 µF के कैपेसिटर श्रेणी में जुड़े हैं। तुल्य धारिता है:",
    },
    o: {
      en: ["30 µF", "6.67 µF", "15 µF", "3.33 µF"],
      hi: ["30 µF", "6.67 µF", "15 µF", "3.33 µF"],
    },
    a: 1,
    x: {
      en: "1/C = 1/10 + 1/20 = 3/20, so C ≈ 6.67 µF.",
      hi: "1/C = 1/10 + 1/20 = 3/20, इसलिए C ≈ 6.67 µF।",
    },
    d: "",
  },
  {
    id: "iti-049",
    diff: "hard",
    q: {
      en: "Two bulbs, 60 W and 100 W, are connected in series on 230 V. Which one glows brighter?",
      hi: "230 V पर 60 W और 100 W के दो बल्ब श्रेणी में जुड़े हैं। कौन-सा ज़्यादा चमकेगा?",
    },
    o: {
      en: ["100 W bulb", "60 W bulb", "Both equally", "Neither glows"],
      hi: ["100 W बल्ब", "60 W बल्ब", "दोनों बराबर", "कोई नहीं चमकेगा"],
    },
    a: 1,
    x: {
      en: "The 60 W bulb has higher resistance, so it gets more voltage and glows brighter in series.",
      hi: "60 W बल्ब का प्रतिरोध ज़्यादा होता है, श्रेणी में उसे ज़्यादा वोल्टेज मिलता है और वह ज़्यादा चमकता है।",
    },
    d: "",
  },
  {
    id: "iti-050",
    diff: "hard",
    q: {
      en: "A 3-phase motor is connected in delta on a 415 V supply. The voltage across each winding is:",
      hi: "415 V सप्लाई पर 3-फेज मोटर डेल्टा में जुड़ी है। हर वाइंडिंग पर वोल्टेज है:",
    },
    o: {
      en: ["240 V", "415 V", "720 V", "230 V"],
      hi: ["240 V", "415 V", "720 V", "230 V"],
    },
    a: 1,
    x: {
      en: "In delta, each winding gets the full line voltage.",
      hi: "डेल्टा में हर वाइंडिंग को पूरा लाइन वोल्टेज मिलता है।",
    },
    d: "delta",
  },
];
