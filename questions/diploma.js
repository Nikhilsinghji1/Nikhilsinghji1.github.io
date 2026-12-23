// Diploma level questions. Har question ek object hai.
// diff: easy | medium | hard   a: sahi option ka number (0=A, 1=B, 2=C, 3=D)
// d: diagram ka naam (ohm, series, parallel, transformer, star, delta, rc) ya khaali ""
// Naya question aakhir me add karo (id ka number agle number par).
window.QUIZ_DIPLOMA = [
  {
    "id": "diploma-001",
    "diff": "easy",
    "q": {
      "en": "Power factor of a purely resistive load is:",
      "hi": "केवल प्रतिरोधी (resistive) लोड का पावर फैक्टर है:"
    },
    "o": {
      "en": [
        "0",
        "0.5",
        "1",
        "0.8 lagging"
      ],
      "hi": [
        "0",
        "0.5",
        "1",
        "0.8 लैगिंग"
      ]
    },
    "a": 2,
    "x": {
      "en": "For pure resistance, φ = 0°, so cos φ = 1.",
      "hi": "शुद्ध प्रतिरोध में φ = 0°, इसलिए cos φ = 1।"
    },
    "d": ""
  },
  {
    "id": "diploma-002",
    "diff": "easy",
    "q": {
      "en": "A lagging power factor is caused by:",
      "hi": "लैगिंग पावर फैक्टर किस कारण होता है?"
    },
    "o": {
      "en": [
        "Capacitive load",
        "Inductive load",
        "Resistive load",
        "Unity load"
      ],
      "hi": [
        "कैपेसिटिव लोड",
        "इंडक्टिव लोड",
        "रेजिस्टिव लोड",
        "यूनिटी लोड"
      ]
    },
    "a": 1,
    "x": {
      "en": "Inductive loads (motors) make current lag the voltage.",
      "hi": "इंडक्टिव लोड (मोटर) में धारा वोल्टेज से पीछे रहती है।"
    },
    "d": ""
  },
  {
    "id": "diploma-003",
    "diff": "easy",
    "q": {
      "en": "The real power formula for a balanced 3-phase load is:",
      "hi": "संतुलित 3-फेज लोड की वास्तविक शक्ति (real power) का सूत्र है:"
    },
    "o": {
      "en": [
        "P = V × I",
        "P = √3 × VL × IL × cos φ",
        "P = VL × IL",
        "P = 3 × V × I × sin φ"
      ],
      "hi": [
        "P = V × I",
        "P = √3 × VL × IL × cos φ",
        "P = VL × IL",
        "P = 3 × V × I × sin φ"
      ]
    },
    "a": 1,
    "x": {
      "en": "P = √3 VL IL cos φ for balanced 3-phase.",
      "hi": "संतुलित 3-फेज के लिए P = √3 VL IL cos φ।"
    },
    "d": ""
  },
  {
    "id": "diploma-004",
    "diff": "easy",
    "q": {
      "en": "Synchronous speed of a 4-pole motor on 50 Hz is:",
      "hi": "50 Hz पर 4-पोल मोटर की सिंक्रोनस गति है:"
    },
    "o": {
      "en": [
        "3000 rpm",
        "1500 rpm",
        "750 rpm",
        "1000 rpm"
      ],
      "hi": [
        "3000 rpm",
        "1500 rpm",
        "750 rpm",
        "1000 rpm"
      ]
    },
    "a": 1,
    "x": {
      "en": "Ns = 120 f ÷ P = 120 × 50 ÷ 4 = 1500 rpm.",
      "hi": "Ns = 120 f ÷ P = 120 × 50 ÷ 4 = 1500 rpm।"
    },
    "d": ""
  },
  {
    "id": "diploma-005",
    "diff": "easy",
    "q": {
      "en": "The slip of an induction motor is defined as:",
      "hi": "इंडक्शन मोटर का स्लिप (slip) है:"
    },
    "o": {
      "en": [
        "(Ns − Nr) ÷ Ns",
        "Nr ÷ Ns",
        "Ns ÷ Nr",
        "(Nr − Ns) × 100"
      ],
      "hi": [
        "(Ns − Nr) ÷ Ns",
        "Nr ÷ Ns",
        "Ns ÷ Nr",
        "(Nr − Ns) × 100"
      ]
    },
    "a": 0,
    "x": {
      "en": "s = (Ns − Nr) ÷ Ns, usually written in % too.",
      "hi": "s = (Ns − Nr) ÷ Ns, आम तौर पर % में भी लिखा जाता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-006",
    "diff": "easy",
    "q": {
      "en": "A star-delta starter is mainly used to:",
      "hi": "स्टार-डेल्टा स्टार्टर मुख्य रूप से किसलिए इस्तेमाल होता है?"
    },
    "o": {
      "en": [
        "Increase starting current",
        "Reduce starting current",
        "Increase speed",
        "Change frequency"
      ],
      "hi": [
        "स्टार्टिंग करंट बढ़ाना",
        "स्टार्टिंग करंट घटाना",
        "गति बढ़ाना",
        "आवृत्ति बदलना"
      ]
    },
    "a": 1,
    "x": {
      "en": "Starting in star reduces the voltage on each winding, so the current is lower.",
      "hi": "स्टार में शुरू करने से हर वाइंडिंग पर वोल्टेज घटता है और करंट भी घटता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-007",
    "diff": "easy",
    "q": {
      "en": "A transformer has maximum efficiency when:",
      "hi": "ट्रांसफॉर्मर की दक्षता अधिकतम कब होती है?"
    },
    "o": {
      "en": [
        "Copper loss = iron loss",
        "Copper loss = 0",
        "Iron loss = 0",
        "Load is zero"
      ],
      "hi": [
        "कॉपर लॉस = आयरन लॉस",
        "कॉपर लॉस = 0",
        "आयरन लॉस = 0",
        "लोड शून्य"
      ]
    },
    "a": 0,
    "x": {
      "en": "Maximum efficiency occurs when variable and constant losses are equal.",
      "hi": "अधिकतम दक्षता तब होती है जब परिवर्तनशील और स्थिर हानियाँ बराबर हों।"
    },
    "d": ""
  },
  {
    "id": "diploma-008",
    "diff": "easy",
    "q": {
      "en": "Voltage regulation of a transformer measures:",
      "hi": "ट्रांसफॉर्मर का वोल्टेज रेगुलेशन मापता है:"
    },
    "o": {
      "en": [
        "Change in secondary voltage from no load to full load",
        "Frequency change",
        "Turns ratio",
        "Core size"
      ],
      "hi": [
        "नो-लोड से फुल-लोड तक सेकेंडरी वोल्टेज में बदलाव",
        "आवृत्ति में बदलाव",
        "टर्न्स अनुपात",
        "कोर का आकार"
      ]
    },
    "a": 0,
    "x": {
      "en": "Regulation = (V_NL − V_FL) ÷ V_FL × 100 %.",
      "hi": "रेगुलेशन = (V_NL − V_FL) ÷ V_FL × 100 %।"
    },
    "d": ""
  },
  {
    "id": "diploma-009",
    "diff": "easy",
    "q": {
      "en": "In a balanced delta connection, line current is:",
      "hi": "संतुलित डेल्टा कनेक्शन में लाइन करंट होता है:"
    },
    "o": {
      "en": [
        "Equal to phase current",
        "√3 times phase current",
        "1/√3 times phase current",
        "Zero"
      ],
      "hi": [
        "फेज करंट के बराबर",
        "फेज करंट का √3 गुना",
        "फेज करंट का 1/√3 गुना",
        "शून्य"
      ]
    },
    "a": 1,
    "x": {
      "en": "In delta, IL = √3 × Iph.",
      "hi": "डेल्टा में IL = √3 × Iph।"
    },
    "d": "delta"
  },
  {
    "id": "diploma-010",
    "diff": "easy",
    "q": {
      "en": "A capacitor bank is connected with motors mainly to:",
      "hi": "मोटरों के साथ कैपेसिटर बैंक मुख्य रूप से क्यों जोड़ा जाता है?"
    },
    "o": {
      "en": [
        "Improve power factor",
        "Increase speed",
        "Reduce voltage",
        "Reduce frequency"
      ],
      "hi": [
        "पावर फैक्टर सुधारने के लिए",
        "गति बढ़ाने के लिए",
        "वोल्टेज घटाने के लिए",
        "आवृत्ति घटाने के लिए"
      ]
    },
    "a": 0,
    "x": {
      "en": "Capacitors supply reactive power locally.",
      "hi": "कैपेसिटर स्थानीय स्तर पर रिएक्टिव पावर देते हैं।"
    },
    "d": ""
  },
  {
    "id": "diploma-011",
    "diff": "medium",
    "q": {
      "en": "Full load current of a 3-phase motor (P in watts, V, pf, η) is:",
      "hi": "3-फेज मोटर की फुल लोड धारा (P वाट में, V, pf, η) का सूत्र है:"
    },
    "o": {
      "en": [
        "I = P ÷ (√3 × V × pf × η)",
        "I = P ÷ (V × pf × η)",
        "I = P × V",
        "I = √3 × P ÷ V"
      ],
      "hi": [
        "I = P ÷ (√3 × V × pf × η)",
        "I = P ÷ (V × pf × η)",
        "I = P × V",
        "I = √3 × P ÷ V"
      ]
    },
    "a": 0,
    "x": {
      "en": "Use P in watts and η as a fraction (0.9 for 90%).",
      "hi": "P को वाट में और η को भिन्न में लें (90% के लिए 0.9)।"
    },
    "d": ""
  },
  {
    "id": "diploma-012",
    "diff": "medium",
    "q": {
      "en": "In a balanced star connection, neutral current is:",
      "hi": "संतुलित लोड वाले स्टार कनेक्शन में न्यूट्रल करंट होता है:"
    },
    "o": {
      "en": [
        "Maximum",
        "Zero",
        "Equal to line current",
        "Double"
      ],
      "hi": [
        "अधिकतम",
        "शून्य",
        "लाइन करंट के बराबर",
        "दोगुना"
      ]
    },
    "a": 1,
    "x": {
      "en": "Balanced phasors add up to zero.",
      "hi": "संतुलित फेज़र्स का योग शून्य होता है।"
    },
    "d": "star"
  },
  {
    "id": "diploma-013",
    "diff": "medium",
    "q": {
      "en": "A series RLC circuit is in resonance when:",
      "hi": "श्रेणी (series) RLC सर्किट रेज़ोनेंस में कब होता है?"
    },
    "o": {
      "en": [
        "XL = XC",
        "XL = 0",
        "Only R = 0",
        "XC = 2XL"
      ],
      "hi": [
        "XL = XC",
        "XL = 0",
        "केवल R = 0",
        "XC = 2XL"
      ]
    },
    "a": 0,
    "x": {
      "en": "At resonance the inductive and capacitive reactances cancel each other.",
      "hi": "रेज़ोनेंस पर इंडक्टिव और कैपेसिटिव रिएक्टेंस एक-दूसरे को काट देते हैं।"
    },
    "d": ""
  },
  {
    "id": "diploma-014",
    "diff": "medium",
    "q": {
      "en": "When temperature rises, the resistance of a copper conductor:",
      "hi": "तापमान बढ़ने पर तांबे के चालक का प्रतिरोध:"
    },
    "o": {
      "en": [
        "Increases",
        "Decreases",
        "Stays the same",
        "Becomes zero"
      ],
      "hi": [
        "बढ़ता है",
        "घटता है",
        "वैसा ही रहता है",
        "शून्य हो जाता है"
      ]
    },
    "a": 0,
    "x": {
      "en": "Copper has a positive temperature coefficient.",
      "hi": "तांबे का तापमान गुणांक धनात्मक होता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-015",
    "diff": "medium",
    "q": {
      "en": "The two-wattmeter method measures:",
      "hi": "टू-वाटमीटर विधि से मापा जाता है:"
    },
    "o": {
      "en": [
        "Reactive power only",
        "Total real power in 3-phase",
        "Frequency",
        "Power factor only"
      ],
      "hi": [
        "केवल रिएक्टिव पावर",
        "3-फेज में कुल वास्तविक शक्ति",
        "आवृत्ति",
        "केवल पावर फैक्टर"
      ]
    },
    "a": 1,
    "x": {
      "en": "The sum of the two wattmeter readings gives total real power.",
      "hi": "दोनों वाटमीटर रीडिंग का योग कुल वास्तविक शक्ति देता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-016",
    "diff": "medium",
    "q": {
      "en": "A megger is used to measure:",
      "hi": "मेगर (megger) से क्या मापा जाता है?"
    },
    "o": {
      "en": [
        "Insulation resistance",
        "Earth voltage",
        "Power factor",
        "Current in amperes"
      ],
      "hi": [
        "इंसुलेशन प्रतिरोध",
        "अर्थ वोल्टेज",
        "पावर फैक्टर",
        "एम्पियर में धारा"
      ]
    },
    "a": 0,
    "x": {
      "en": "A megger measures very high resistance such as insulation.",
      "hi": "मेगर बहुत अधिक प्रतिरोध, जैसे इंसुलेशन, को मापता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-017",
    "diff": "medium",
    "q": {
      "en": "The EMF equation of a transformer uses:",
      "hi": "ट्रांसफॉर्मर के EMF समीकरण में प्रयोग होता है:"
    },
    "o": {
      "en": [
        "Frequency and number of turns",
        "Colour of the wire",
        "Length of the wire",
        "Room temperature"
      ],
      "hi": [
        "आवृत्ति और टर्न्स की संख्या",
        "तार का रंग",
        "तार की लंबाई",
        "कमरे का तापमान"
      ]
    },
    "a": 0,
    "x": {
      "en": "E = 4.44 × f × N × Φm (for a transformer winding).",
      "hi": "E = 4.44 × f × N × Φm (ट्रांसफॉर्मर वाइंडिंग के लिए)।"
    },
    "d": ""
  },
  {
    "id": "diploma-018",
    "diff": "medium",
    "q": {
      "en": "At slip s, the rotor frequency of an induction motor is:",
      "hi": "स्लिप s पर इंडक्शन मोटर की रोटर आवृत्ति है:"
    },
    "o": {
      "en": [
        "s × f",
        "f ÷ s",
        "f",
        "s ÷ f"
      ],
      "hi": [
        "s × f",
        "f ÷ s",
        "f",
        "s ÷ f"
      ]
    },
    "a": 0,
    "x": {
      "en": "Rotor frequency fr = s × fs.",
      "hi": "रोटर आवृत्ति fr = s × fs।"
    },
    "d": ""
  },
  {
    "id": "diploma-019",
    "diff": "medium",
    "q": {
      "en": "A bridge rectifier uses how many diodes?",
      "hi": "ब्रिज रेक्टिफायर में कितने डायोड लगते हैं?"
    },
    "o": {
      "en": [
        "1",
        "2",
        "4",
        "6"
      ],
      "hi": [
        "1",
        "2",
        "4",
        "6"
      ]
    },
    "a": 2,
    "x": {
      "en": "A full-wave bridge uses four diodes.",
      "hi": "फुल-वेव ब्रिज में चार डायोड लगते हैं।"
    },
    "d": ""
  },
  {
    "id": "diploma-020",
    "diff": "medium",
    "q": {
      "en": "A fuse rating should be chosen:",
      "hi": "फ्यूज रेटिंग कैसे चुनी जानी चाहिए?"
    },
    "o": {
      "en": [
        "Slightly above the full load current",
        "Far above the cable rating",
        "As low as possible",
        "Equal to zero"
      ],
      "hi": [
        "फुल लोड करंट से थोड़ा ऊपर",
        "केबल रेटिंग से बहुत ऊपर",
        "जितनी हो सके कम",
        "शून्य के बराबर"
      ]
    },
    "a": 0,
    "x": {
      "en": "The fuse protects the cable, so it is rated just above the load current.",
      "hi": "फ्यूज केबल की रक्षा करता है, इसलिए उसकी रेटिंग लोड करंट से थोड़ा ऊपर रखी जाती है।"
    },
    "d": ""
  },
  {
    "id": "diploma-021",
    "diff": "easy",
    "q": {
      "en": "A relay is basically a switch operated by:",
      "hi": "रिले मूल रूप से एक स्विच है जो चलता है:"
    },
    "o": {
      "en": [
        "A permanent magnet",
        "An electromagnet",
        "Heat only",
        "Light only"
      ],
      "hi": [
        "परमानेंट मैगनेट से",
        "इलेक्ट्रोमैग्नेट से",
        "केवल ऊष्मा से",
        "केवल प्रकाश से"
      ]
    },
    "a": 1,
    "x": {
      "en": "A coil energised by current becomes an electromagnet, which moves the contacts.",
      "hi": "धारा से ऊर्जित कॉइल इलेक्ट्रोमैग्नेट बनती है, जो कॉन्टैक्ट्स को चलाती है।"
    },
    "d": ""
  },
  {
    "id": "diploma-022",
    "diff": "easy",
    "q": {
      "en": "Back EMF in a DC motor:",
      "hi": "DC मोटर में बैक EMF:"
    },
    "o": {
      "en": [
        "Adds to the applied voltage",
        "Opposes the applied voltage",
        "Is always zero",
        "Equals the supply frequency"
      ],
      "hi": [
        "लगाए गए वोल्टेज में जुड़ता है",
        "लगाए गए वोल्टेज का विरोध करता है",
        "हमेशा शून्य होता है",
        "सप्लाई आवृत्ति के बराबर होता है"
      ]
    },
    "a": 1,
    "x": {
      "en": "Back EMF opposes the applied voltage and limits the armature current.",
      "hi": "बैक EMF लगाए गए वोल्टेज का विरोध करता है और आर्मेचर करंट को सीमित करता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-023",
    "diff": "easy",
    "q": {
      "en": "A 2-pole alternator runs at 3000 rpm. Its frequency is:",
      "hi": "2-पोल अल्टरनेटर 3000 rpm पर चलता है। उसकी आवृत्ति है:"
    },
    "o": {
      "en": [
        "25 Hz",
        "50 Hz",
        "100 Hz",
        "60 Hz"
      ],
      "hi": [
        "25 Hz",
        "50 Hz",
        "100 Hz",
        "60 Hz"
      ]
    },
    "a": 1,
    "x": {
      "en": "f = P × N ÷ 120 = 2 × 3000 ÷ 120 = 50 Hz.",
      "hi": "f = P × N ÷ 120 = 2 × 3000 ÷ 120 = 50 Hz।"
    },
    "d": ""
  },
  {
    "id": "diploma-024",
    "diff": "easy",
    "q": {
      "en": "Transmission voltage is raised mainly to reduce:",
      "hi": "ट्रांसमिशन वोल्टेज मुख्य रूप से किसे कम करने के लिए बढ़ाया जाता है?"
    },
    "o": {
      "en": [
        "Frequency",
        "Line losses",
        "Number of towers",
        "Load"
      ],
      "hi": [
        "आवृत्ति",
        "लाइन लॉस",
        "टावरों की संख्या",
        "लोड"
      ]
    },
    "a": 1,
    "x": {
      "en": "For the same power, higher voltage means lower current, so I²R losses fall.",
      "hi": "समान शक्ति के लिए ज़्यादा वोल्टेज से करंट कम होता है, इसलिए I²R हानि घटती है।"
    },
    "d": ""
  },
  {
    "id": "diploma-025",
    "diff": "easy",
    "q": {
      "en": "EOQ in inventory control stands for:",
      "hi": "इन्वेंटरी कंट्रोल में EOQ का मतलब है:"
    },
    "o": {
      "en": [
        "Electrical Output Quantity",
        "Economic Order Quantity",
        "Estimated Overall Quality",
        "Energy Output Quotient"
      ],
      "hi": [
        "इलेक्ट्रिकल आउटपुट क्वांटिटी",
        "इकोनॉमिक ऑर्डर क्वांटिटी",
        "अनुमानित कुल गुणवत्ता",
        "एनर्जी आउटपुट कोटिएंट"
      ]
    },
    "a": 1,
    "x": {
      "en": "EOQ is the order size that minimises total ordering and holding cost.",
      "hi": "EOQ वह ऑर्डर मात्रा है जिससे ऑर्डर और रखरखाव की कुल लागत कम हो।"
    },
    "d": ""
  },
  {
    "id": "diploma-026",
    "diff": "easy",
    "q": {
      "en": "In a DC shunt motor, the field winding is connected:",
      "hi": "DC शंट मोटर में फ़ील्ड वाइंडिंग कैसे जुड़ी होती है?"
    },
    "o": {
      "en": [
        "In series with the armature",
        "In parallel with the armature",
        "Only to the earth",
        "Not connected"
      ],
      "hi": [
        "आर्मेचर के साथ श्रेणी में",
        "आर्मेचर के समानांतर",
        "केवल अर्थ से",
        "जुड़ी नहीं होती"
      ]
    },
    "a": 1,
    "x": {
      "en": "In a shunt motor the field is in parallel with the armature.",
      "hi": "शंट मोटर में फ़ील्ड आर्मेचर के समानांतर जुड़ी होती है।"
    },
    "d": ""
  },
  {
    "id": "diploma-027",
    "diff": "easy",
    "q": {
      "en": "A capacitor bank for power factor correction is connected:",
      "hi": "पावर फैक्टर सुधार के लिए कैपेसिटर बैंक कैसे जोड़ा जाता है?"
    },
    "o": {
      "en": [
        "In series with the load",
        "In parallel with the load",
        "Only to the neutral",
        "In the earth wire"
      ],
      "hi": [
        "लोड के साथ श्रेणी में",
        "लोड के समानांतर",
        "केवल न्यूट्रल से",
        "अर्थ तार में"
      ]
    },
    "a": 1,
    "x": {
      "en": "It is connected in parallel so that it supplies reactive power locally.",
      "hi": "इसे समानांतर में जोड़ते हैं ताकि वह स्थानीय स्तर पर रिएक्टिव पावर दे।"
    },
    "d": ""
  },
  {
    "id": "diploma-028",
    "diff": "easy",
    "q": {
      "en": "At no load, the current drawn by a transformer is mainly:",
      "hi": "नो-लोड पर ट्रांसफॉर्मर द्वारा ली गई धारा मुख्य रूप से होती है:"
    },
    "o": {
      "en": [
        "Load current",
        "Magnetising current",
        "Short circuit current",
        "Zero"
      ],
      "hi": [
        "लोड करंट",
        "मैग्नेटाइजिंग करंट",
        "शॉर्ट सर्किट करंट",
        "शून्य"
      ]
    },
    "a": 1,
    "x": {
      "en": "At no load the transformer draws only the current needed to magnetise the core.",
      "hi": "नो-लोड पर ट्रांसफॉर्मर केवल कोर को चुम्बकित करने जितनी धारा लेता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-029",
    "diff": "easy",
    "q": {
      "en": "The most common rotor type in a 3-phase induction motor is:",
      "hi": "3-फेज इंडक्शन मोटर में सबसे आम रोटर प्रकार है:"
    },
    "o": {
      "en": [
        "Slip ring",
        "Squirrel cage",
        "Commutator",
        "Salient pole"
      ],
      "hi": [
        "स्लिप रिंग",
        "स्क्विरल केज",
        "कम्यूटेटर",
        "सैलिएंट पोल"
      ]
    },
    "a": 1,
    "x": {
      "en": "Squirrel cage rotors are simple, rugged and cheap.",
      "hi": "स्क्विरल केज रोटर सरल, मज़बूत और सस्ता होता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-030",
    "diff": "easy",
    "q": {
      "en": "An earth fault relay senses:",
      "hi": "अर्थ फॉल्ट रिले किसे महसूस करता है?"
    },
    "o": {
      "en": [
        "Voltage only",
        "Earth or residual current",
        "Frequency only",
        "Power factor only"
      ],
      "hi": [
        "केवल वोल्टेज",
        "अर्थ या रेज़िड्यूअल करंट",
        "केवल आवृत्ति",
        "केवल पावर फैक्टर"
      ]
    },
    "a": 1,
    "x": {
      "en": "It detects current flowing to earth, which shows an earth fault.",
      "hi": "यह ज़मीन की ओर जाने वाली धारा को पहचानता है, जो अर्थ फॉल्ट दिखाती है।"
    },
    "d": ""
  },
  {
    "id": "diploma-031",
    "diff": "medium",
    "q": {
      "en": "A transformer delivers 10 kW output with 0.5 kW total losses. Its efficiency is:",
      "hi": "एक ट्रांसफॉर्मर 10 kW आउटपुट देता है और कुल लॉस 0.5 kW है। उसकी दक्षता है:"
    },
    "o": {
      "en": [
        "95.2%",
        "90%",
        "50%",
        "99.5%"
      ],
      "hi": [
        "95.2%",
        "90%",
        "50%",
        "99.5%"
      ]
    },
    "a": 0,
    "x": {
      "en": "Efficiency = output ÷ (output + losses) = 10 ÷ 10.5 ≈ 95.2%.",
      "hi": "दक्षता = आउटपुट ÷ (आउटपुट + लॉस) = 10 ÷ 10.5 ≈ 95.2%।"
    },
    "d": ""
  },
  {
    "id": "diploma-032",
    "diff": "medium",
    "q": {
      "en": "A 6-pole motor on a 50 Hz supply has a synchronous speed of:",
      "hi": "50 Hz सप्लाई पर 6-पोल मोटर की सिंक्रोनस गति है:"
    },
    "o": {
      "en": [
        "1500 rpm",
        "1000 rpm",
        "750 rpm",
        "3000 rpm"
      ],
      "hi": [
        "1500 rpm",
        "1000 rpm",
        "750 rpm",
        "3000 rpm"
      ]
    },
    "a": 1,
    "x": {
      "en": "Ns = 120 × 50 ÷ 6 = 1000 rpm.",
      "hi": "Ns = 120 × 50 ÷ 6 = 1000 rpm।"
    },
    "d": ""
  },
  {
    "id": "diploma-033",
    "diff": "medium",
    "q": {
      "en": "A 4-pole induction motor on 50 Hz runs at 1440 rpm. Its slip is:",
      "hi": "50 Hz पर 4-पोल इंडक्शन मोटर 1440 rpm पर चलती है। उसका स्लिप है:"
    },
    "o": {
      "en": [
        "4%",
        "1%",
        "10%",
        "40%"
      ],
      "hi": [
        "4%",
        "1%",
        "10%",
        "40%"
      ]
    },
    "a": 0,
    "x": {
      "en": "Ns = 1500 rpm, so s = (1500 − 1440) ÷ 1500 = 4%.",
      "hi": "Ns = 1500 rpm, इसलिए s = (1500 − 1440) ÷ 1500 = 4%।"
    },
    "d": ""
  },
  {
    "id": "diploma-034",
    "diff": "medium",
    "q": {
      "en": "ABC analysis of inventory classifies items mainly by their:",
      "hi": "इन्वेंटरी की ABC analysis मुख्य रूप से आइटम्स को किस आधार पर बांटती है?"
    },
    "o": {
      "en": [
        "Colour",
        "Consumption value",
        "Weight",
        "Supplier name"
      ],
      "hi": [
        "रंग",
        "खपत मूल्य (consumption value)",
        "वज़न",
        "सप्लायर का नाम"
      ]
    },
    "a": 1,
    "x": {
      "en": "A items are high-value, C items are low-value, and control effort is planned accordingly.",
      "hi": "A आइटम्स ज़्यादा मूल्य वाले, C कम मूल्य वाले होते हैं, और नियंत्रण उसी हिसाब से होता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-035",
    "diff": "medium",
    "q": {
      "en": "A 4-pole alternator runs at 1500 rpm. Its frequency is:",
      "hi": "4-पोल अल्टरनेटर 1500 rpm पर चलता है। उसकी आवृत्ति है:"
    },
    "o": {
      "en": [
        "25 Hz",
        "50 Hz",
        "100 Hz",
        "75 Hz"
      ],
      "hi": [
        "25 Hz",
        "50 Hz",
        "100 Hz",
        "75 Hz"
      ]
    },
    "a": 1,
    "x": {
      "en": "f = P × N ÷ 120 = 4 × 1500 ÷ 120 = 50 Hz.",
      "hi": "f = P × N ÷ 120 = 4 × 1500 ÷ 120 = 50 Hz।"
    },
    "d": ""
  },
  {
    "id": "diploma-036",
    "diff": "medium",
    "q": {
      "en": "A load has real power 8 kW and apparent power 10 kVA. The power factor is:",
      "hi": "एक लोड की वास्तविक शक्ति 8 kW और आभासी शक्ति 10 kVA है। पावर फैक्टर है:"
    },
    "o": {
      "en": [
        "0.8",
        "1.25",
        "0.6",
        "0.5"
      ],
      "hi": [
        "0.8",
        "1.25",
        "0.6",
        "0.5"
      ]
    },
    "a": 0,
    "x": {
      "en": "pf = kW ÷ kVA = 8 ÷ 10 = 0.8.",
      "hi": "pf = kW ÷ kVA = 8 ÷ 10 = 0.8।"
    },
    "d": ""
  },
  {
    "id": "diploma-037",
    "diff": "medium",
    "q": {
      "en": "To raise a 100 kW load from 0.7 to 0.9 power factor, the capacitor bank needed is about:",
      "hi": "100 kW लोड का पावर फैक्टर 0.7 से 0.9 करने के लिए कैपेसिटर बैंक लगभग कितना चाहिए?"
    },
    "o": {
      "en": [
        "53.6 kVAR",
        "100 kVAR",
        "25 kVAR",
        "10 kVAR"
      ],
      "hi": [
        "53.6 kVAR",
        "100 kVAR",
        "25 kVAR",
        "10 kVAR"
      ]
    },
    "a": 0,
    "x": {
      "en": "Qc = P × (tan φ1 − tan φ2) = 100 × (1.02 − 0.484) ≈ 53.6 kVAR.",
      "hi": "Qc = P × (tan φ1 − tan φ2) = 100 × (1.02 − 0.484) ≈ 53.6 kVAR।"
    },
    "d": ""
  },
  {
    "id": "diploma-038",
    "diff": "medium",
    "q": {
      "en": "A 15 kW, 415 V, 3-phase load at pf 0.85 draws a line current of about:",
      "hi": "415 V पर 15 kW, 0.85 pf का 3-फेज लोड लगभग कितनी लाइन धारा लेगा?"
    },
    "o": {
      "en": [
        "24.5 A",
        "15 A",
        "8.7 A",
        "40 A"
      ],
      "hi": [
        "24.5 A",
        "15 A",
        "8.7 A",
        "40 A"
      ]
    },
    "a": 0,
    "x": {
      "en": "IL = 15000 ÷ (√3 × 415 × 0.85) ≈ 24.5 A.",
      "hi": "IL = 15000 ÷ (√3 × 415 × 0.85) ≈ 24.5 A।"
    },
    "d": "star"
  },
  {
    "id": "diploma-039",
    "diff": "medium",
    "q": {
      "en": "In a 3-phase, 4-wire star system, the neutral is used to:",
      "hi": "3-फेज, 4-वायर स्टार सिस्टम में न्यूट्रल किसलिए इस्तेमाल होता है?"
    },
    "o": {
      "en": [
        "Start motors",
        "Supply 230 V single-phase loads",
        "Increase frequency",
        "Replace the earth"
      ],
      "hi": [
        "मोटर स्टार्ट करने के लिए",
        "230 V सिंगल-फेज लोड देने के लिए",
        "आवृत्ति बढ़ाने के लिए",
        "अर्थ की जगह लेने के लिए"
      ]
    },
    "a": 1,
    "x": {
      "en": "Each phase to neutral gives 230 V for single-phase loads.",
      "hi": "हर फेज और न्यूट्रल के बीच 230 V मिलता है, जो सिंगल-फेज लोड के लिए है।"
    },
    "d": ""
  },
  {
    "id": "diploma-040",
    "diff": "medium",
    "q": {
      "en": "A transformer has 1100 primary turns and 110 secondary turns. With 1100 V on the primary, the secondary voltage is:",
      "hi": "ट्रांसफॉर्मर में 1100 प्राइमरी और 110 सेकेंडरी टर्न्स हैं। प्राइमरी पर 1100 V होने पर सेकेंडरी वोल्टेज है:"
    },
    "o": {
      "en": [
        "11 V",
        "110 V",
        "1100 V",
        "220 V"
      ],
      "hi": [
        "11 V",
        "110 V",
        "1100 V",
        "220 V"
      ]
    },
    "a": 1,
    "x": {
      "en": "V2 = V1 × N2 ÷ N1 = 1100 × 110 ÷ 1100 = 110 V.",
      "hi": "V2 = V1 × N2 ÷ N1 = 1100 × 110 ÷ 1100 = 110 V।"
    },
    "d": "transformer"
  },
  {
    "id": "diploma-041",
    "diff": "hard",
    "q": {
      "en": "A transformer has no-load voltage 230 V and full-load voltage 220 V. Its voltage regulation is:",
      "hi": "ट्रांसफॉर्मर का नो-लोड वोल्टेज 230 V और फुल-लोड वोल्टेज 220 V है। उसका वोल्टेज रेगुलेशन है:"
    },
    "o": {
      "en": [
        "4.55%",
        "10%",
        "2.5%",
        "4.35%"
      ],
      "hi": [
        "4.55%",
        "10%",
        "2.5%",
        "4.35%"
      ]
    },
    "a": 0,
    "x": {
      "en": "Regulation = (230 − 220) ÷ 220 × 100 ≈ 4.55%.",
      "hi": "रेगुलेशन = (230 − 220) ÷ 220 × 100 ≈ 4.55%।"
    },
    "d": ""
  },
  {
    "id": "diploma-042",
    "diff": "hard",
    "q": {
      "en": "A 500 kVA transformer delivers full load at power factor 0.8. The real power delivered is:",
      "hi": "500 kVA ट्रांसफॉर्मर 0.8 पावर फैक्टर पर फुल लोड देता है। दी गई वास्तविक शक्ति है:"
    },
    "o": {
      "en": [
        "400 kW",
        "500 kW",
        "625 kW",
        "200 kW"
      ],
      "hi": [
        "400 kW",
        "500 kW",
        "625 kW",
        "200 kW"
      ]
    },
    "a": 0,
    "x": {
      "en": "kW = kVA × pf = 500 × 0.8 = 400 kW.",
      "hi": "kW = kVA × pf = 500 × 0.8 = 400 kW।"
    },
    "d": ""
  },
  {
    "id": "diploma-043",
    "diff": "hard",
    "q": {
      "en": "A 3-phase, 4-pole induction motor on 50 Hz has 3% slip. The rotor frequency is:",
      "hi": "50 Hz पर 4-पोल 3-फेज इंडक्शन मोटर का स्लिप 3% है। रोटर आवृत्ति है:"
    },
    "o": {
      "en": [
        "1.5 Hz",
        "50 Hz",
        "3 Hz",
        "0.03 Hz"
      ],
      "hi": [
        "1.5 Hz",
        "50 Hz",
        "3 Hz",
        "0.03 Hz"
      ]
    },
    "a": 0,
    "x": {
      "en": "fr = s × f = 0.03 × 50 = 1.5 Hz.",
      "hi": "fr = s × f = 0.03 × 50 = 1.5 Hz।"
    },
    "d": ""
  },
  {
    "id": "diploma-044",
    "diff": "hard",
    "q": {
      "en": "A DC shunt generator has EMF 240 V, armature resistance 0.5 Ω and armature current 20 A. Its terminal voltage is:",
      "hi": "DC शंट जनरेटर का EMF 240 V, आर्मेचर प्रतिरोध 0.5 Ω और आर्मेचर करंट 20 A है। उसका टर्मिनल वोल्टेज है:"
    },
    "o": {
      "en": [
        "230 V",
        "240 V",
        "250 V",
        "220 V"
      ],
      "hi": [
        "230 V",
        "240 V",
        "250 V",
        "220 V"
      ]
    },
    "a": 0,
    "x": {
      "en": "V = E − Ia × Ra = 240 − 20 × 0.5 = 230 V.",
      "hi": "V = E − Ia × Ra = 240 − 20 × 0.5 = 230 V।"
    },
    "d": ""
  },
  {
    "id": "diploma-045",
    "diff": "hard",
    "q": {
      "en": "A transformer has iron loss 2 kW and full-load copper loss 2 kW. At half load, the total loss is:",
      "hi": "ट्रांसफॉर्मर का आयरन लॉस 2 kW और फुल-लोड कॉपर लॉस 2 kW है। हाफ लोड पर कुल लॉस है:"
    },
    "o": {
      "en": [
        "2.5 kW",
        "1 kW",
        "4 kW",
        "2 kW"
      ],
      "hi": [
        "2.5 kW",
        "1 kW",
        "4 kW",
        "2 kW"
      ]
    },
    "a": 0,
    "x": {
      "en": "Copper loss scales with the square of load: 2 × (½)² = 0.5 kW. Total = 2 + 0.5 = 2.5 kW.",
      "hi": "कॉपर लॉस लोड के वर्ग के अनुपात में बदलता है: 2 × (½)² = 0.5 kW। कुल = 2 + 0.5 = 2.5 kW।"
    },
    "d": ""
  },
  {
    "id": "diploma-046",
    "diff": "hard",
    "q": {
      "en": "Star-delta starting reduces the starting current to about:",
      "hi": "स्टार-डेल्टा स्टार्टिंग स्टार्टिंग करंट को लगभग कितना कर देता है?"
    },
    "o": {
      "en": [
        "1/2 of direct-on-line",
        "1/3 of direct-on-line",
        "1/6 of direct-on-line",
        "1/9 of direct-on-line"
      ],
      "hi": [
        "डायरेक्ट-ऑन-लाइन का 1/2",
        "डायरेक्ट-ऑन-लाइन का 1/3",
        "डायरेक्ट-ऑन-लाइन का 1/6",
        "डायरेक्ट-ऑन-लाइन का 1/9"
      ]
    },
    "a": 1,
    "x": {
      "en": "In star the winding voltage is divided by √3, so the current falls to one third.",
      "hi": "स्टार में वाइंडिंग वोल्टेज √3 से बंटता है, इसलिए करंट एक-तिहाई हो जाता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-047",
    "diff": "hard",
    "q": {
      "en": "A 132 kV line carries 50 MW at power factor 0.8. The line current is about:",
      "hi": "132 kV लाइन 0.8 पावर फैक्टर पर 50 MW ले जाती है। लाइन करंट लगभग है:"
    },
    "o": {
      "en": [
        "274 A",
        "50 A",
        "500 A",
        "1000 A"
      ],
      "hi": [
        "274 A",
        "50 A",
        "500 A",
        "1000 A"
      ]
    },
    "a": 0,
    "x": {
      "en": "I = P ÷ (√3 × V × pf) = 50 × 10⁶ ÷ (1.732 × 132 × 10³ × 0.8) ≈ 274 A.",
      "hi": "I = P ÷ (√3 × V × pf) = 50 × 10⁶ ÷ (1.732 × 132 × 10³ × 0.8) ≈ 274 A।"
    },
    "d": ""
  },
  {
    "id": "diploma-048",
    "diff": "hard",
    "q": {
      "en": "The operating time of an inverse-time overcurrent relay:",
      "hi": "इनवर्स-टाइम ओवरकरंट रिले का ऑपरेटिंग समय:"
    },
    "o": {
      "en": [
        "Increases as fault current increases",
        "Decreases as fault current increases",
        "Stays constant",
        "Depends on the colour of the relay"
      ],
      "hi": [
        "फॉल्ट करंट बढ़ने पर बढ़ता है",
        "फॉल्ट करंट बढ़ने पर घटता है",
        "हमेशा स्थिर रहता है",
        "रिले के रंग पर निर्भर करता है"
      ]
    },
    "a": 1,
    "x": {
      "en": "Higher fault current makes the relay operate faster.",
      "hi": "ज़्यादा फॉल्ट करंट होने पर रिले जल्दी चलता है।"
    },
    "d": ""
  },
  {
    "id": "diploma-049",
    "diff": "hard",
    "q": {
      "en": "Daily usage is 20 units, lead time is 5 days, and safety stock is 30 units. The reorder point is:",
      "hi": "रोज़ की खपत 20 यूनिट, लीड टाइम 5 दिन और सेफ्टी स्टॉक 30 यूनिट है। रीऑर्डर पॉइंट है:"
    },
    "o": {
      "en": [
        "100 units",
        "130 units",
        "30 units",
        "150 units"
      ],
      "hi": [
        "100 यूनिट",
        "130 यूनिट",
        "30 यूनिट",
        "150 यूनिट"
      ]
    },
    "a": 1,
    "x": {
      "en": "ROP = daily usage × lead time + safety stock = 20 × 5 + 30 = 130 units.",
      "hi": "ROP = रोज़ की खपत × लीड टाइम + सेफ्टी स्टॉक = 20 × 5 + 30 = 130 यूनिट।"
    },
    "d": ""
  },
  {
    "id": "diploma-050",
    "diff": "hard",
    "q": {
      "en": "In the two-wattmeter method, readings W1 = 600 W and W2 = 200 W. The total power is:",
      "hi": "टू-वाटमीटर विधि में रीडिंग W1 = 600 W और W2 = 200 W हैं। कुल शक्ति है:"
    },
    "o": {
      "en": [
        "800 W",
        "400 W",
        "600 W",
        "1200 W"
      ],
      "hi": [
        "800 W",
        "400 W",
        "600 W",
        "1200 W"
      ]
    },
    "a": 0,
    "x": {
      "en": "Total power = W1 + W2 = 600 + 200 = 800 W.",
      "hi": "कुल शक्ति = W1 + W2 = 600 + 200 = 800 W।"
    },
    "d": ""
  }
];
