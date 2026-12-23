// B.Tech level questions. Har question ek object hai.
// diff: easy | medium | hard   a: sahi option ka number (0=A, 1=B, 2=C, 3=D)
// d: diagram ka naam (ohm, series, parallel, transformer, star, delta, rc) ya khaali ""
// Naya question aakhir me add karo (id ka number agle number par).
window.QUIZ_BTECH = [
  {
    "id": "btech-001",
    "diff": "easy",
    "q": {
      "en": "Per-unit value = actual value ÷ :",
      "hi": "Per-unit मान = वास्तविक मान ÷ :"
    },
    "o": {
      "en": [
        "Base value",
        "Average value",
        "Peak value",
        "RMS value"
      ],
      "hi": [
        "बेस मान",
        "औसत मान",
        "पीक मान",
        "RMS मान"
      ]
    },
    "a": 0,
    "x": {
      "en": "Per-unit normalises quantities by a chosen base value.",
      "hi": "Per-unit मात्राओं को एक चुने हुए बेस मान से सामान्य करता है।"
    },
    "d": ""
  },
  {
    "id": "btech-002",
    "diff": "easy",
    "q": {
      "en": "A balanced set in symmetrical components consists of:",
      "hi": "सिमेट्रिकल कंपोनेंट्स में संतुलित सेट में होते हैं:"
    },
    "o": {
      "en": [
        "Positive, negative and zero sequence",
        "Only positive sequence",
        "Only zero sequence",
        "Only negative sequence"
      ],
      "hi": [
        "पॉजिटिव, नेगेटिव और ज़ीरो सीक्वेंस",
        "केवल पॉजिटिव सीक्वेंस",
        "केवल ज़ीरो सीक्वेंस",
        "केवल नेगेटिव सीक्वेंस"
      ]
    },
    "a": 0,
    "x": {
      "en": "An unbalanced set is resolved into three sequence components.",
      "hi": "असंतुलित फेज़र्स को तीन सीक्वेंस कंपोनेंट्स में बांटा जाता है।"
    },
    "d": ""
  },
  {
    "id": "btech-003",
    "diff": "easy",
    "q": {
      "en": "In a lossless line, power transfer is maximum at a power angle δ of:",
      "hi": "लॉसलेस लाइन में पावर ट्रांसफर अधिकतम किस पावर एंगल δ पर होता है?"
    },
    "o": {
      "en": [
        "90°",
        "0°",
        "45°",
        "180°"
      ],
      "hi": [
        "90°",
        "0°",
        "45°",
        "180°"
      ]
    },
    "a": 0,
    "x": {
      "en": "P = (E·V / X) sin δ is maximum at δ = 90°.",
      "hi": "P = (E·V / X) sin δ, δ = 90° पर अधिकतम होता है।"
    },
    "d": ""
  },
  {
    "id": "btech-004",
    "diff": "easy",
    "q": {
      "en": "Nodal analysis is based on:",
      "hi": "नोडल एनालिसिस किस नियम पर आधारित है?"
    },
    "o": {
      "en": [
        "KCL",
        "KVL only",
        "Ohm’s law only",
        "Thevenin theorem"
      ],
      "hi": [
        "KCL (केसीएल)",
        "केवल KVL",
        "केवल ओम का नियम",
        "थेवेनिन प्रमेय"
      ]
    },
    "a": 0,
    "x": {
      "en": "The sum of currents at each node is zero (KCL).",
      "hi": "हर नोड पर धाराओं का योग शून्य होता है (KCL)।"
    },
    "d": ""
  },
  {
    "id": "btech-005",
    "diff": "easy",
    "q": {
      "en": "The superposition theorem applies to:",
      "hi": "सुपरपोज़िशन प्रमेय किस पर लागू होता है?"
    },
    "o": {
      "en": [
        "Linear networks",
        "Only non-linear networks",
        "Only DC networks",
        "Only ideal transformers"
      ],
      "hi": [
        "लीनियर नेटवर्क",
        "केवल नॉन-लीनियर नेटवर्क",
        "केवल DC नेटवर्क",
        "केवल आदर्श ट्रांसफॉर्मर"
      ]
    },
    "a": 0,
    "x": {
      "en": "Superposition works for linear, bilateral networks.",
      "hi": "सुपरपोज़िशन लीनियर नेटवर्क के लिए लागू होता है।"
    },
    "d": ""
  },
  {
    "id": "btech-006",
    "diff": "easy",
    "q": {
      "en": "The Thevenin voltage equals:",
      "hi": "थेवेनिन वोल्टेज बराबर होता है:"
    },
    "o": {
      "en": [
        "Open-circuit voltage across the terminals",
        "Short-circuit current",
        "Load voltage",
        "Zero"
      ],
      "hi": [
        "टर्मिनल पर ओपन-सर्किट वोल्टेज",
        "शॉर्ट-सर्किट धारा",
        "लोड वोल्टेज",
        "शून्य"
      ]
    },
    "a": 0,
    "x": {
      "en": "Vth is the open-circuit voltage at the port.",
      "hi": "Vth पोर्ट पर ओपन-सर्किट वोल्टेज होता है।"
    },
    "d": ""
  },
  {
    "id": "btech-007",
    "diff": "easy",
    "q": {
      "en": "The Routh-Hurwitz criterion is used to check:",
      "hi": "Routh-Hurwitz criterion किसकी जांच के लिए है?"
    },
    "o": {
      "en": [
        "Stability of a system",
        "Frequency response",
        "Transformer losses",
        "Load flow"
      ],
      "hi": [
        "सिस्टम की स्थिरता (stability)",
        "फ्रीक्वेंसी रिस्पॉन्स",
        "ट्रांसफॉर्मर लॉस",
        "लोड फ्लो"
      ]
    },
    "a": 0,
    "x": {
      "en": "It checks the characteristic polynomial roots for stability.",
      "hi": "यह कैरेक्टरिस्टिक पॉलिनोमियल के रूट्स से स्थिरता जांचता है।"
    },
    "d": ""
  },
  {
    "id": "btech-008",
    "diff": "easy",
    "q": {
      "en": "The Laplace transform of a unit step is:",
      "hi": "यूनिट स्टेप का लाप्लास ट्रांसफॉर्म है:"
    },
    "o": {
      "en": [
        "1/s",
        "s",
        "1/s²",
        "1"
      ],
      "hi": [
        "1/s",
        "s",
        "1/s²",
        "1"
      ]
    },
    "a": 0,
    "x": {
      "en": "L{u(t)} = 1/s.",
      "hi": "L{u(t)} = 1/s।"
    },
    "d": ""
  },
  {
    "id": "btech-009",
    "diff": "easy",
    "q": {
      "en": "The input impedance of an ideal op-amp is:",
      "hi": "आदर्श op-amp की इनपुट इम्पीडेंस होती है:"
    },
    "o": {
      "en": [
        "Zero",
        "Infinite",
        "1 kΩ",
        "50 Ω"
      ],
      "hi": [
        "शून्य",
        "अनंत",
        "1 kΩ",
        "50 Ω"
      ]
    },
    "a": 1,
    "x": {
      "en": "An ideal op-amp draws no input current.",
      "hi": "आदर्श op-amp कोई इनपुट करंट नहीं लेता।"
    },
    "d": ""
  },
  {
    "id": "btech-010",
    "diff": "easy",
    "q": {
      "en": "A thyristor (SCR) is turned off by:",
      "hi": "थाइरिस्टर (SCR) बंद (turn-off) कैसे होता है?"
    },
    "o": {
      "en": [
        "Reducing current below the holding current",
        "Increasing gate voltage",
        "Adding more gate pulses",
        "Raising anode voltage"
      ],
      "hi": [
        "करंट को होल्डिंग करंट से नीचे लाकर",
        "गेट वोल्टेज बढ़ाकर",
        "ज़्यादा गेट पल्स जोड़कर",
        "एनोड वोल्टेज बढ़ाकर"
      ]
    },
    "a": 0,
    "x": {
      "en": "When current falls below the holding current, the SCR turns off.",
      "hi": "होल्डिंग करंट से नीचे धारा होने पर SCR बंद हो जाता है।"
    },
    "d": ""
  },
  {
    "id": "btech-011",
    "diff": "medium",
    "q": {
      "en": "In a star connection, the third harmonic current flows through:",
      "hi": "स्टार कनेक्शन में थर्ड हार्मोनिक करंट कहां से बहता है?"
    },
    "o": {
      "en": [
        "The neutral conductor",
        "Line only",
        "Delta winding only",
        "Ground only"
      ],
      "hi": [
        "न्यूट्रल कंडक्टर में",
        "केवल लाइन में",
        "केवल डेल्टा वाइंडिंग में",
        "केवल ग्राउंड में"
      ]
    },
    "a": 0,
    "x": {
      "en": "Triplen harmonics add in phase and return through the neutral.",
      "hi": "ट्रिपलेन हार्मोनिक्स एक ही फेज़ में जुड़कर न्यूट्रल से लौटते हैं।"
    },
    "d": "star"
  },
  {
    "id": "btech-012",
    "diff": "medium",
    "q": {
      "en": "The Newton-Raphson method is used in:",
      "hi": "न्यूटन-रैफसन विधि किसमें इस्तेमाल होती है?"
    },
    "o": {
      "en": [
        "Load flow analysis",
        "Ohm’s law",
        "Fuse rating",
        "Earthing design"
      ],
      "hi": [
        "लोड फ्लो एनालिसिस",
        "ओम का नियम",
        "फ्यूज रेटिंग",
        "अर्थिंग डिज़ाइन"
      ]
    },
    "a": 0,
    "x": {
      "en": "It solves the nonlinear power flow equations iteratively.",
      "hi": "यह नॉन-लीनियर पावर फ्लो समीकरणों को बार-बार हल करता है।"
    },
    "d": ""
  },
  {
    "id": "btech-013",
    "diff": "medium",
    "q": {
      "en": "For long lines, the main advantage of HVDC over HVAC is:",
      "hi": "लंबी लाइनों के लिए HVAC की तुलना में HVDC का मुख्य फायदा है:"
    },
    "o": {
      "en": [
        "No charging current loss on the line",
        "Uses a lower voltage",
        "No converters needed",
        "Only for short distance"
      ],
      "hi": [
        "लाइन पर चार्जिंग करंट का नुकसान नहीं",
        "कम वोल्टेज इस्तेमाल होता है",
        "कन्वर्टर की ज़रूरत नहीं",
        "केवल छोटी दूरी के लिए"
      ]
    },
    "a": 0,
    "x": {
      "en": "DC lines avoid the capacitive charging current of AC lines.",
      "hi": "DC लाइन में AC लाइन जैसा कैपेसिटिव चार्जिंग करंट नहीं होता।"
    },
    "d": ""
  },
  {
    "id": "btech-014",
    "diff": "medium",
    "q": {
      "en": "A Bode plot is used for:",
      "hi": "बोड प्लॉट किसलिए इस्तेमाल होता है?"
    },
    "o": {
      "en": [
        "Frequency response",
        "Transformer design",
        "Thermal analysis",
        "Load shedding"
      ],
      "hi": [
        "फ्रीक्वेंसी रिस्पॉन्स",
        "ट्रांसफॉर्मर डिज़ाइन",
        "थर्मल एनालिसिस",
        "लोड शेडिंग"
      ]
    },
    "a": 0,
    "x": {
      "en": "It plots gain and phase against frequency.",
      "hi": "यह गेन और फेज़ को फ्रीक्वेंसी के सापेक्ष दिखाता है।"
    },
    "d": ""
  },
  {
    "id": "btech-015",
    "diff": "medium",
    "q": {
      "en": "A low-pass RC filter passes:",
      "hi": "RC लो-पास फिल्टर किसे पास करता है?"
    },
    "o": {
      "en": [
        "Low frequencies",
        "High frequencies only",
        "DC only",
        "No frequency"
      ],
      "hi": [
        "कम आवृत्ति",
        "केवल उच्च आवृत्ति",
        "केवल DC",
        "कोई आवृत्ति नहीं"
      ]
    },
    "a": 0,
    "x": {
      "en": "The capacitor shunts high frequencies away from the output.",
      "hi": "कैपेसिटर उच्च आवृत्ति को आउटपुट से दूर ज़मीन की ओर ले जाता है।"
    },
    "d": "rc"
  },
  {
    "id": "btech-016",
    "diff": "medium",
    "q": {
      "en": "The stator field of a synchronous machine rotates at:",
      "hi": "सिंक्रोनस मशीन का स्टेटर फ़ील्ड किस गति से घूमता है?"
    },
    "o": {
      "en": [
        "Synchronous speed",
        "Zero speed",
        "Rotor speed",
        "Random speed"
      ],
      "hi": [
        "सिंक्रोनस गति",
        "शून्य गति",
        "रोटर की गति",
        "अनियमित गति"
      ]
    },
    "a": 0,
    "x": {
      "en": "The rotating field runs at synchronous speed.",
      "hi": "घूमता फ़ील्ड सिंक्रोनस गति से घूमता है।"
    },
    "d": ""
  },
  {
    "id": "btech-017",
    "diff": "medium",
    "q": {
      "en": "Short-circuit MVA equals:",
      "hi": "शॉर्ट-सर्किट MVA बराबर है:"
    },
    "o": {
      "en": [
        "Base MVA ÷ per-unit impedance",
        "Base MVA × per-unit impedance",
        "V × I only",
        "Zero"
      ],
      "hi": [
        "बेस MVA ÷ पर-यूनिट इम्पीडेंस",
        "बेस MVA × पर-यूनिट इम्पीडेंस",
        "केवल V × I",
        "शून्य"
      ]
    },
    "a": 0,
    "x": {
      "en": "MVA_sc = MVA_base ÷ Z_pu.",
      "hi": "MVA_sc = MVA_base ÷ Z_pu।"
    },
    "d": ""
  },
  {
    "id": "btech-018",
    "diff": "medium",
    "q": {
      "en": "Corona loss increases with:",
      "hi": "कोरोना लॉस किसके साथ बढ़ता है?"
    },
    "o": {
      "en": [
        "Higher voltage and altitude",
        "Lower voltage",
        "Low humidity only",
        "Shorter line"
      ],
      "hi": [
        "अधिक वोल्टेज और ऊंचाई",
        "कम वोल्टेज",
        "केवल कम नमी",
        "छोटी लाइन"
      ]
    },
    "a": 0,
    "x": {
      "en": "Corona starts when the electric field exceeds the breakdown level of air.",
      "hi": "कोरोना तब होता है जब विद्युत क्षेत्र हवा की सीमा से अधिक हो जाए।"
    },
    "d": ""
  },
  {
    "id": "btech-019",
    "diff": "medium",
    "q": {
      "en": "The aim of economic dispatch is to:",
      "hi": "इकोनॉमिक डिस्पैच का उद्देश्य है:"
    },
    "o": {
      "en": [
        "Minimise generation cost",
        "Maximise frequency",
        "Increase losses",
        "Remove generators"
      ],
      "hi": [
        "उत्पादन लागत कम करना",
        "आवृत्ति बढ़ाना",
        "लॉस बढ़ाना",
        "जनरेटर हटाना"
      ]
    },
    "a": 0,
    "x": {
      "en": "Load is shared among units to keep the total cost lowest.",
      "hi": "कुल लागत सबसे कम रखने के लिए लोड यूनिट्स में बांटा जाता है।"
    },
    "d": ""
  },
  {
    "id": "btech-020",
    "diff": "medium",
    "q": {
      "en": "In a delta-connected load, the phase voltage equals:",
      "hi": "डेल्टा से जुड़े लोड का फेज वोल्टेज बराबर होता है:"
    },
    "o": {
      "en": [
        "Line voltage",
        "Line voltage ÷ √3",
        "Line voltage × √3",
        "Zero"
      ],
      "hi": [
        "लाइन वोल्टेज",
        "लाइन वोल्टेज ÷ √3",
        "लाइन वोल्टेज × √3",
        "शून्य"
      ]
    },
    "a": 0,
    "x": {
      "en": "In delta, the phase voltage equals the line voltage.",
      "hi": "डेल्टा में फेज वोल्टेज लाइन वोल्टेज के बराबर होता है।"
    },
    "d": "delta"
  },
  {
    "id": "btech-021",
    "diff": "easy",
    "q": {
      "en": "The Ferranti effect is a rise in voltage at the receiving end of:",
      "hi": "फेरांटी प्रभाव (Ferranti effect) में किसके रिसीविंग एंड पर वोल्टेज बढ़ता है?"
    },
    "o": {
      "en": [
        "A heavily loaded short line",
        "A lightly loaded long overhead line",
        "A DC line",
        "A motor terminal"
      ],
      "hi": [
        "भारी लोड वाली छोटी लाइन",
        "हल्के लोड वाली लंबी ओवरहेड लाइन",
        "DC लाइन",
        "मोटर टर्मिनल"
      ]
    },
    "a": 1,
    "x": {
      "en": "Line capacitance raises the receiving-end voltage when the load is very light.",
      "hi": "जब लोड बहुत हल्का होता है, तब लाइन कैपेसिटेंस रिसीविंग एंड वोल्टेज बढ़ा देता है।"
    },
    "d": ""
  },
  {
    "id": "btech-022",
    "diff": "easy",
    "q": {
      "en": "The surge impedance of a transmission line is approximately:",
      "hi": "ट्रांसमिशन लाइन की सर्ज इम्पीडेंस लगभग होती है:"
    },
    "o": {
      "en": [
        "√(L/C)",
        "√(LC)",
        "L/C",
        "1/√(LC)"
      ],
      "hi": [
        "√(L/C)",
        "√(LC)",
        "L/C",
        "1/√(LC)"
      ]
    },
    "a": 0,
    "x": {
      "en": "Surge impedance Zs = √(L/C), where L and C are per unit length values.",
      "hi": "सर्ज इम्पीडेंस Zs = √(L/C), जहां L और C प्रति इकाई लंबाई के मान हैं।"
    },
    "d": ""
  },
  {
    "id": "btech-023",
    "diff": "easy",
    "q": {
      "en": "Which relay compares the currents entering and leaving a protected zone?",
      "hi": "कौन-सा रिले संरक्षित ज़ोन में आने और बाहर जाने वाली धाराओं की तुलना करता है?"
    },
    "o": {
      "en": [
        "Distance relay",
        "Differential relay",
        "Overcurrent relay",
        "Earth fault relay"
      ],
      "hi": [
        "डिस्टेंस रिले",
        "डिफरेंशियल रिले",
        "ओवरकरंट रिले",
        "अर्थ फॉल्ट रिले"
      ]
    },
    "a": 1,
    "x": {
      "en": "A differential relay trips when the difference between the two currents is large.",
      "hi": "डिफरेंशियल रिले तब ट्रिप करता है जब दोनों धाराओं का अंतर बड़ा हो।"
    },
    "d": "transformer"
  },
  {
    "id": "btech-024",
    "diff": "easy",
    "q": {
      "en": "The secondary of a current transformer (CT) must never be:",
      "hi": "करंट ट्रांसफॉर्मर (CT) की सेकेंडरी कभी नहीं होनी चाहिए:"
    },
    "o": {
      "en": [
        "Short-circuited",
        "Open-circuited",
        "Earthed",
        "Loaded"
      ],
      "hi": [
        "शॉर्ट-सर्किट",
        "ओपन-सर्किट",
        "अर्थ की हुई",
        "लोड से जुड़ी"
      ]
    },
    "a": 1,
    "x": {
      "en": "An open CT secondary can produce dangerously high voltage.",
      "hi": "CT की सेकेंडरी खुली रहने पर बहुत ज़्यादा खतरनाक वोल्टेज बन सकता है।"
    },
    "d": ""
  },
  {
    "id": "btech-025",
    "diff": "easy",
    "q": {
      "en": "The standard secondary voltage of a potential transformer (PT) is usually:",
      "hi": "पोटेंशियल ट्रांसफॉर्मर (PT) की मानक सेकेंडरी वोल्टेज आम तौर पर होती है:"
    },
    "o": {
      "en": [
        "11 V",
        "110 V",
        "1100 V",
        "440 V"
      ],
      "hi": [
        "11 V",
        "110 V",
        "1100 V",
        "440 V"
      ]
    },
    "a": 1,
    "x": {
      "en": "PTs are commonly rated for a 110 V secondary.",
      "hi": "PT आम तौर पर 110 V सेकेंडरी के लिए बनाए जाते हैं।"
    },
    "d": ""
  },
  {
    "id": "btech-026",
    "diff": "easy",
    "q": {
      "en": "A fully controlled 3-phase bridge rectifier uses how many thyristors?",
      "hi": "पूरी तरह नियंत्रित (fully controlled) 3-फेज ब्रिज रेक्टिफायर में कितने थाइरिस्टर लगते हैं?"
    },
    "o": {
      "en": [
        "3",
        "4",
        "6",
        "12"
      ],
      "hi": [
        "3",
        "4",
        "6",
        "12"
      ]
    },
    "a": 2,
    "x": {
      "en": "A 3-phase bridge has six SCRs, giving six pulses per cycle.",
      "hi": "3-फेज ब्रिज में छह SCR होते हैं, जिससे हर चक्र में छह पल्स मिलते हैं।"
    },
    "d": ""
  },
  {
    "id": "btech-027",
    "diff": "easy",
    "q": {
      "en": "The equal area criterion is used to study:",
      "hi": "इक्वल एरिया क्राइटेरियन का उपयोग किसके अध्ययन में होता है?"
    },
    "o": {
      "en": [
        "Voltage regulation",
        "Transient stability",
        "Harmonics",
        "Corona loss"
      ],
      "hi": [
        "वोल्टेज रेगुलेशन",
        "ट्रांज़िएंट स्टेबिलिटी",
        "हार्मोनिक्स",
        "कोरोना लॉस"
      ]
    },
    "a": 1,
    "x": {
      "en": "It checks whether a generator stays in synchronism after a large disturbance.",
      "hi": "यह जांचता है कि बड़े विक्षोभ के बाद जनरेटर सिंक्रोनिज़्म में रहता है या नहीं।"
    },
    "d": ""
  },
  {
    "id": "btech-028",
    "diff": "easy",
    "q": {
      "en": "The Gauss-Seidel method is mainly used for:",
      "hi": "गॉस-सीडेल विधि मुख्य रूप से किसके लिए उपयोग होती है?"
    },
    "o": {
      "en": [
        "Transient stability",
        "Load flow",
        "Economic dispatch",
        "Short-circuit study"
      ],
      "hi": [
        "ट्रांज़िएंट स्टेबिलिटी",
        "लोड फ्लो",
        "इकोनॉमिक डिस्पैच",
        "शॉर्ट-सर्किट अध्ययन"
      ]
    },
    "a": 1,
    "x": {
      "en": "It solves the bus voltage equations iteratively in power flow studies.",
      "hi": "पावर फ्लो अध्ययन में यह बस वोल्टेज समीकरणों को बार-बार हल करता है।"
    },
    "d": ""
  },
  {
    "id": "btech-029",
    "diff": "easy",
    "q": {
      "en": "In a PID controller, the D term acts on:",
      "hi": "PID कंट्रोलर में D टर्म किस पर काम करता है?"
    },
    "o": {
      "en": [
        "Sum of past errors",
        "Rate of change of error",
        "Magnitude of the error only",
        "Frequency of the signal"
      ],
      "hi": [
        "पिछली त्रुटियों का योग",
        "त्रुटि के बदलने की दर (rate of change)",
        "केवल त्रुटि के परिमाण पर",
        "सिग्नल की आवृत्ति पर"
      ]
    },
    "a": 1,
    "x": {
      "en": "The derivative term reacts to how fast the error is changing.",
      "hi": "डेरिवेटिव टर्म यह देखता है कि त्रुटि कितनी तेज़ी से बदल रही है।"
    },
    "d": ""
  },
  {
    "id": "btech-030",
    "diff": "easy",
    "q": {
      "en": "The Nyquist sampling rule says the sampling frequency must be at least:",
      "hi": "Nyquist सैंपलिंग नियम के अनुसार सैंपलिंग आवृत्ति कम से कम होनी चाहिए:"
    },
    "o": {
      "en": [
        "Half the highest signal frequency",
        "Equal to the highest signal frequency",
        "Twice the highest signal frequency",
        "Ten times the highest signal frequency"
      ],
      "hi": [
        "सबसे ऊंची सिग्नल आवृत्ति की आधी",
        "सबसे ऊंची सिग्नल आवृत्ति के बराबर",
        "सबसे ऊंची सिग्नल आवृत्ति का दोगुना",
        "सबसे ऊंची सिग्नल आवृत्ति का दस गुना"
      ]
    },
    "a": 2,
    "x": {
      "en": "Sampling at twice the highest frequency avoids aliasing.",
      "hi": "सबसे ऊंची आवृत्ति के दोगुनी दर पर सैंपल लेने से एलियासिंग नहीं होती।"
    },
    "d": ""
  },
  {
    "id": "btech-031",
    "diff": "medium",
    "q": {
      "en": "A 200 MVA, 11 kV, 3-phase base gives a base current of about:",
      "hi": "200 MVA, 11 kV, 3-फेज बेस पर बेस करंट लगभग है:"
    },
    "o": {
      "en": [
        "10.5 kA",
        "105 kA",
        "1.05 kA",
        "0.105 kA"
      ],
      "hi": [
        "10.5 kA",
        "105 kA",
        "1.05 kA",
        "0.105 kA"
      ]
    },
    "a": 0,
    "x": {
      "en": "I_base = S ÷ (√3 × V) = 200 × 10⁶ ÷ (1.732 × 11 × 10³) ≈ 10.5 kA.",
      "hi": "I_base = S ÷ (√3 × V) = 200 × 10⁶ ÷ (1.732 × 11 × 10³) ≈ 10.5 kA।"
    },
    "d": ""
  },
  {
    "id": "btech-032",
    "diff": "medium",
    "q": {
      "en": "An impedance of 0.2 pu on a 50 MVA base is converted to a 100 MVA base. The new value is:",
      "hi": "50 MVA बेस पर 0.2 pu इम्पीडेंस को 100 MVA बेस पर बदला गया। नया मान है:"
    },
    "o": {
      "en": [
        "0.1 pu",
        "0.4 pu",
        "0.2 pu",
        "0.8 pu"
      ],
      "hi": [
        "0.1 pu",
        "0.4 pu",
        "0.2 pu",
        "0.8 pu"
      ]
    },
    "a": 1,
    "x": {
      "en": "Z_new = Z_old × (MVA_new ÷ MVA_old) = 0.2 × 100 ÷ 50 = 0.4 pu.",
      "hi": "Z_new = Z_old × (MVA_new ÷ MVA_old) = 0.2 × 100 ÷ 50 = 0.4 pu।"
    },
    "d": ""
  },
  {
    "id": "btech-033",
    "diff": "medium",
    "q": {
      "en": "For P = Pmax × sin δ, the power transferred at δ = 30° is:",
      "hi": "P = Pmax × sin δ के अनुसार δ = 30° पर स्थानांतरित शक्ति है:"
    },
    "o": {
      "en": [
        "0.5 Pmax",
        "0.707 Pmax",
        "0.866 Pmax",
        "1.0 Pmax"
      ],
      "hi": [
        "0.5 Pmax",
        "0.707 Pmax",
        "0.866 Pmax",
        "1.0 Pmax"
      ]
    },
    "a": 0,
    "x": {
      "en": "sin 30° = 0.5, so P = 0.5 Pmax.",
      "hi": "sin 30° = 0.5, इसलिए P = 0.5 Pmax।"
    },
    "d": ""
  },
  {
    "id": "btech-034",
    "diff": "medium",
    "q": {
      "en": "The maximum torque of an induction motor occurs when the slip equals:",
      "hi": "इंडक्शन मोटर का अधिकतम टॉर्क किस स्लिप पर होता है?"
    },
    "o": {
      "en": [
        "Zero",
        "R2 ÷ X2",
        "One, always",
        "Half, always"
      ],
      "hi": [
        "शून्य",
        "R2 ÷ X2",
        "हमेशा एक",
        "हमेशा आधा"
      ]
    },
    "a": 1,
    "x": {
      "en": "At maximum torque, slip s_m = R2 ÷ X2 (rotor resistance ÷ rotor reactance at standstill).",
      "hi": "अधिकतम टॉर्क पर स्लिप s_m = R2 ÷ X2 (स्टैंडस्टिल पर रोटर प्रतिरोध ÷ रोटर रिएक्टेंस) होता है।"
    },
    "d": ""
  },
  {
    "id": "btech-035",
    "diff": "medium",
    "q": {
      "en": "In the Norton equivalent of a network, the Norton current source equals:",
      "hi": "नेटवर्क के नॉर्टन समतुल्य में नॉर्टन करंट स्रोत बराबर होता है:"
    },
    "o": {
      "en": [
        "The open-circuit voltage",
        "The short-circuit current at the terminals",
        "The load current",
        "Zero"
      ],
      "hi": [
        "ओपन-सर्किट वोल्टेज के",
        "टर्मिनल पर शॉर्ट-सर्किट करंट के",
        "लोड करंट के",
        "शून्य के"
      ]
    },
    "a": 1,
    "x": {
      "en": "The Norton current is the short-circuit current between the two terminals.",
      "hi": "नॉर्टन करंट दोनों टर्मिनलों के बीच का शॉर्ट-सर्किट करंट होता है।"
    },
    "d": ""
  },
  {
    "id": "btech-036",
    "diff": "medium",
    "q": {
      "en": "For static apparatus such as transformers and lines, the positive and negative sequence impedances are:",
      "hi": "ट्रांसफॉर्मर और लाइन जैसे स्थिर (static) उपकरणों में पॉजिटिव और नेगेटिव सीक्वेंस इम्पीडेंस होते हैं:"
    },
    "o": {
      "en": [
        "Equal",
        "Zero",
        "Infinite",
        "Negative of each other"
      ],
      "hi": [
        "बराबर",
        "शून्य",
        "अनंत",
        "एक-दूसरे के ऋणात्मक"
      ]
    },
    "a": 0,
    "x": {
      "en": "For static apparatus the sequence impedances are equal, as the phase order does not change the impedance.",
      "hi": "स्थिर उपकरणों में सीक्वेंस इम्पीडेंस बराबर होते हैं, क्योंकि फेज क्रम से इम्पीडेंस नहीं बदलता।"
    },
    "d": ""
  },
  {
    "id": "btech-037",
    "diff": "medium",
    "q": {
      "en": "For a system to be stable by the Routh criterion, all elements of the first column must be:",
      "hi": "Routh criterion से सिस्टम स्थिर होने के लिए पहले कॉलम के सभी तत्व होने चाहिए:"
    },
    "o": {
      "en": [
        "Zero",
        "Positive",
        "Negative",
        "Complex"
      ],
      "hi": [
        "शून्य",
        "धनात्मक (positive)",
        "ऋणात्मक",
        "कॉम्प्लेक्स"
      ]
    },
    "a": 1,
    "x": {
      "en": "No sign change in the first column means no roots in the right half plane.",
      "hi": "पहले कॉलम में चिह्न बदलाव न होने का मतलब है कि दाहिने आधे तल में कोई रूट नहीं है।"
    },
    "d": ""
  },
  {
    "id": "btech-038",
    "diff": "medium",
    "q": {
      "en": "A closed-loop system is stable when its gain margin and phase margin are:",
      "hi": "क्लोज़्ड-लूप सिस्टम स्थिर तब होता है जब उसका गेन मार्जिन और फेज मार्जिन होते हैं:"
    },
    "o": {
      "en": [
        "Negative",
        "Positive",
        "Zero",
        "Infinite"
      ],
      "hi": [
        "ऋणात्मक",
        "धनात्मक",
        "शून्य",
        "अनंत"
      ]
    },
    "a": 1,
    "x": {
      "en": "Positive margins mean the system has some safety before instability.",
      "hi": "धनात्मक मार्जिन का मतलब है कि अस्थिरता से पहले सिस्टम के पास कुछ सुरक्षा है।"
    },
    "d": ""
  },
  {
    "id": "btech-039",
    "diff": "medium",
    "q": {
      "en": "An inverting op-amp amplifier has Rf = 10 kΩ and Rin = 1 kΩ. Its gain is:",
      "hi": "इनवर्टिंग op-amp एम्पलीफायर में Rf = 10 kΩ और Rin = 1 kΩ है। उसका गेन है:"
    },
    "o": {
      "en": [
        "+10",
        "−10",
        "−1",
        "−100"
      ],
      "hi": [
        "+10",
        "−10",
        "−1",
        "−100"
      ]
    },
    "a": 1,
    "x": {
      "en": "Gain = −Rf ÷ Rin = −10.",
      "hi": "गेन = −Rf ÷ Rin = −10।"
    },
    "d": ""
  },
  {
    "id": "btech-040",
    "diff": "medium",
    "q": {
      "en": "A half-wave uncontrolled rectifier (α = 0) gives an average output voltage of:",
      "hi": "एक हाफ-वेव अनकंट्रोल्ड रेक्टिफायर (α = 0) का औसत आउटपुट वोल्टेज है:"
    },
    "o": {
      "en": [
        "0.318 Vm",
        "0.636 Vm",
        "0.5 Vm",
        "Vm"
      ],
      "hi": [
        "0.318 Vm",
        "0.636 Vm",
        "0.5 Vm",
        "Vm"
      ]
    },
    "a": 0,
    "x": {
      "en": "Average value = Vm ÷ π = 0.318 Vm.",
      "hi": "औसत मान = Vm ÷ π = 0.318 Vm।"
    },
    "d": ""
  },
  {
    "id": "btech-041",
    "diff": "hard",
    "q": {
      "en": "A 400 kV line has L = 1 mH/km and C = 0.01 µF/km. Its surge impedance is about:",
      "hi": "400 kV लाइन में L = 1 mH/km और C = 0.01 µF/km है। उसकी सर्ज इम्पीडेंस लगभग है:"
    },
    "o": {
      "en": [
        "316 Ω",
        "100 Ω",
        "50 Ω",
        "1000 Ω"
      ],
      "hi": [
        "316 Ω",
        "100 Ω",
        "50 Ω",
        "1000 Ω"
      ]
    },
    "a": 0,
    "x": {
      "en": "Zs = √(L ÷ C) = √(10⁻³ ÷ 10⁻⁸) ≈ 316 Ω.",
      "hi": "Zs = √(L ÷ C) = √(10⁻³ ÷ 10⁻⁸) ≈ 316 Ω।"
    },
    "d": ""
  },
  {
    "id": "btech-042",
    "diff": "hard",
    "q": {
      "en": "The surge impedance loading of a 400 kV line with Zs ≈ 316 Ω is about:",
      "hi": "Zs ≈ 316 Ω वाली 400 kV लाइन की सर्ज इम्पीडेंस लोडिंग (SIL) लगभग है:"
    },
    "o": {
      "en": [
        "50.6 MW",
        "506 MW",
        "5.06 MW",
        "5060 MW"
      ],
      "hi": [
        "50.6 MW",
        "506 MW",
        "5.06 MW",
        "5060 MW"
      ]
    },
    "a": 1,
    "x": {
      "en": "SIL = V² ÷ Zs = (400 × 10³)² ÷ 316 ≈ 506 MW.",
      "hi": "SIL = V² ÷ Zs = (400 × 10³)² ÷ 316 ≈ 506 MW।"
    },
    "d": ""
  },
  {
    "id": "btech-043",
    "diff": "hard",
    "q": {
      "en": "A system has a base of 100 MVA and a per-unit impedance of 0.2 pu. The short-circuit MVA is:",
      "hi": "एक सिस्टम का बेस 100 MVA और पर-यूनिट इम्पीडेंस 0.2 pu है। शॉर्ट-सर्किट MVA है:"
    },
    "o": {
      "en": [
        "500 MVA",
        "20 MVA",
        "50 MVA",
        "100 MVA"
      ],
      "hi": [
        "500 MVA",
        "20 MVA",
        "50 MVA",
        "100 MVA"
      ]
    },
    "a": 0,
    "x": {
      "en": "MVA_sc = MVA_base ÷ Z_pu = 100 ÷ 0.2 = 500 MVA.",
      "hi": "MVA_sc = MVA_base ÷ Z_pu = 100 ÷ 0.2 = 500 MVA।"
    },
    "d": ""
  },
  {
    "id": "btech-044",
    "diff": "hard",
    "q": {
      "en": "In load flow, a voltage-controlled (PV) bus has specified values of:",
      "hi": "लोड फ्लो में वोल्टेज-नियंत्रित (PV) बस पर निर्दिष्ट मान होते हैं:"
    },
    "o": {
      "en": [
        "P and Q",
        "P and |V|",
        "Q and |V|",
        "V and θ"
      ],
      "hi": [
        "P और Q",
        "P और |V|",
        "Q और |V|",
        "V और θ"
      ]
    },
    "a": 1,
    "x": {
      "en": "At a PV bus, real power and voltage magnitude are known; Q and angle are solved.",
      "hi": "PV बस पर वास्तविक शक्ति और वोल्टेज परिमाण ज्ञात होते हैं; Q और कोण हल किए जाते हैं।"
    },
    "d": ""
  },
  {
    "id": "btech-045",
    "diff": "hard",
    "q": {
      "en": "A larger generator inertia constant H, for the same fault, makes the critical clearing time:",
      "hi": "समान फॉल्ट के लिए जनरेटर का इनर्शिया कॉन्स्टेंट H बड़ा होने पर क्रिटिकल क्लियरिंग टाइम:"
    },
    "o": {
      "en": [
        "Increase",
        "Decrease",
        "Stay unchanged",
        "Make the system always unstable"
      ],
      "hi": [
        "बढ़ता है",
        "घटता है",
        "वैसा ही रहता है",
        "सिस्टम को हमेशा अस्थिर करता है"
      ]
    },
    "a": 0,
    "x": {
      "en": "Higher inertia slows the rotor acceleration, so more clearing time is allowed.",
      "hi": "ज़्यादा इनर्शिया से रोटर की त्वरण धीमा होता है, इसलिए फॉल्ट साफ़ करने का ज़्यादा समय मिलता है।"
    },
    "d": ""
  },
  {
    "id": "btech-046",
    "diff": "hard",
    "q": {
      "en": "For inverter operation of an HVDC converter, the firing angle must be:",
      "hi": "HVDC कन्वर्टर के इन्वर्टर ऑपरेशन के लिए फायरिंग एंगल होना चाहिए:"
    },
    "o": {
      "en": [
        "Less than 90°",
        "Equal to 90°",
        "Greater than 90°",
        "Zero"
      ],
      "hi": [
        "90° से कम",
        "90° के बराबर",
        "90° से ज़्यादा",
        "शून्य"
      ]
    },
    "a": 2,
    "x": {
      "en": "Firing angles above 90° make the converter return power to the AC side.",
      "hi": "90° से ज़्यादा फायरिंग एंगल से कन्वर्टर पावर को AC सिस्टम में वापस भेजता है।"
    },
    "d": ""
  },
  {
    "id": "btech-047",
    "diff": "hard",
    "q": {
      "en": "A Buchholz relay protects an oil-immersed transformer against:",
      "hi": "Buchholz रिले ऑयल-इमर्स्ड ट्रांसफॉर्मर को किससे बचाता है?"
    },
    "o": {
      "en": [
        "External overload only",
        "Internal faults and gas accumulation",
        "Earth faults only",
        "Voltage surges only"
      ],
      "hi": [
        "केवल बाहरी ओवरलोड",
        "आंतरिक फॉल्ट और गैस का जमा होना",
        "केवल अर्थ फॉल्ट",
        "केवल वोल्टेज सर्ज"
      ]
    },
    "a": 1,
    "x": {
      "en": "Gas formed by internal arcing collects in the relay and triggers an alarm or trip.",
      "hi": "आंतरिक आर्किंग से बनी गैस रिले में जमा होकर अलार्म या ट्रिप करती है।"
    },
    "d": "transformer"
  },
  {
    "id": "btech-048",
    "diff": "hard",
    "q": {
      "en": "A distance relay works by measuring:",
      "hi": "डिस्टेंस रिले किसे मापकर काम करता है?"
    },
    "o": {
      "en": [
        "Frequency",
        "Impedance (V ÷ I) up to the fault",
        "Power factor only",
        "Temperature"
      ],
      "hi": [
        "आवृत्ति",
        "फॉल्ट तक इम्पीडेंस (V ÷ I)",
        "केवल पावर फैक्टर",
        "तापमान"
      ]
    },
    "a": 1,
    "x": {
      "en": "The measured impedance is proportional to the distance to the fault.",
      "hi": "मापा गया इम्पीडेंस फॉल्ट की दूरी के अनुपात में होता है।"
    },
    "d": ""
  },
  {
    "id": "btech-049",
    "diff": "hard",
    "q": {
      "en": "The Z-transform of the unit step sequence u(k) is:",
      "hi": "यूनिट स्टेप सीक्वेंस u(k) का Z-transform है:"
    },
    "o": {
      "en": [
        "z ÷ (z − 1)",
        "1 ÷ z",
        "z",
        "(z − 1) ÷ z"
      ],
      "hi": [
        "z ÷ (z − 1)",
        "1 ÷ z",
        "z",
        "(z − 1) ÷ z"
      ]
    },
    "a": 0,
    "x": {
      "en": "Z{u(k)} = Σ z⁻ᵏ = z ÷ (z − 1) for |z| > 1.",
      "hi": "Z{u(k)} = Σ z⁻ᵏ = z ÷ (z − 1), जहां |z| > 1।"
    },
    "d": ""
  },
  {
    "id": "btech-050",
    "diff": "hard",
    "q": {
      "en": "The short-circuit ratio of a synchronous generator is 1 ÷ Xd(pu). For Xd = 1.0 pu, the SCR is:",
      "hi": "सिंक्रोनस जनरेटर का शॉर्ट-सर्किट रेशियो 1 ÷ Xd(pu) है। Xd = 1.0 pu पर SCR है:"
    },
    "o": {
      "en": [
        "0.5",
        "1.0",
        "2.0",
        "0.1"
      ],
      "hi": [
        "0.5",
        "1.0",
        "2.0",
        "0.1"
      ]
    },
    "a": 1,
    "x": {
      "en": "SCR = 1 ÷ 1.0 = 1.0.",
      "hi": "SCR = 1 ÷ 1.0 = 1.0।"
    },
    "d": ""
  }
];
