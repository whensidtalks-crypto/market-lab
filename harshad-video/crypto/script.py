# 30 s reel: Bitcoin / Ethereum crash, 3-5 Dec 2026 (Gemini Charon). (devanagari for TTS, roman captions); tokens align 1:1, "_" glues words.
LINES = [
("दो महीने पहले Rohan ने एक_लाख_रुपये का Bitcoin लिया। आज बचे हैं, सिर्फ़ अड़तालीस_हज़ार।", "Do mahine pehle Rohan ne ₹1_lakh ka Bitcoin liya. Aaj bache hain, sirf ₹48_hazaar."),
("तीन December की रात, market गिरा।", "3 December ki raat, market gira."),
("Bitcoin, उनसठ_हज़ार_डॉलर से सीधा बयालीस_हज़ार। सिर्फ़ दो दिन में।", "Bitcoin, $59K se seedha $42K. Sirf do din mein."),
("Ethereum, तेरह_सौ_डॉलर के नीचे।", "Ethereum, $1,300 ke neeche."),
("एक दिन में, लगभग चार_billion_डॉलर के उधार वाले trades, साफ़।", "Ek din mein, lagbhag $4B ke udhaar wale trades, saaf."),
("दोस्त Vicky उधार पे खेल रहा था। Account, zero.", "Dost Vicky udhaar pe khel raha tha. Account, zero."),
("Rohan बचा, क्योंकि उसने सिर्फ़ उतना लगाया, जितना खो सकता था।", "Rohan bacha, kyunki usne sirf utna lagaya, jitna kho sakta tha."),
("आप होते तो? Buy the dip, या दूर? Comment करो।", "Aap hote toh? Buy the dip, ya door? Comment karo."),
]
if __name__ == "__main__":
    bad = 0
    for d, r in LINES:
        dt = [t for t in d.split() if not t.startswith("[")]
        if len(dt) != len(r.split()):
            bad += 1; print("MISMATCH", len(dt), len(r.split()), dt, r.split())
    tts = " ".join(d.replace("_", " ") for d, _ in LINES)
    print(len(tts), "chars", len(tts.split()), "words", "bad", bad)
    open("crypto/tts.txt", "w").write(tts)
