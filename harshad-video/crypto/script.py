# 30 s reel v2: Bitcoin / Ethereum crash, 3-5 Dec 2026 (Gemini, expressive). (devanagari for TTS, roman captions); tokens align 1:1, "_" glues words.
LINES = [
("सिर्फ़ दो महीने, और आधा पैसा गायब!", "Sirf do mahine, aur aadha paisa gayab!"),
("Rohan का एक_लाख का Bitcoin, आज सिर्फ़ अड़तालीस_हज़ार।", "Rohan ka ₹1_lakh ka Bitcoin, aaj sirf ₹48_hazaar."),
("तीन December की रात... market धड़ाम!", "3 December ki raat, market dhadaam!"),
("Bitcoin, उनसठ_हज़ार_डॉलर से सीधा बयालीस_हज़ार। सिर्फ़ दो दिन में!", "Bitcoin, $59K se seedha $42K. Sirf do din mein!"),
("Ethereum, तेरह_सौ_डॉलर के नीचे।", "Ethereum, $1,300 ke neeche."),
("एक दिन में, चार_billion_डॉलर के उधार वाले trades, साफ़!", "Ek din mein, $4B ke udhaar wale trades, saaf!"),
("दोस्त Vicky उधार पे खेल रहा था। Account? Zero!", "Dost Vicky udhaar pe khel raha tha. Account? Zero!"),
("पर Rohan बच गया, क्योंकि उसने सिर्फ़ उतना लगाया, जितना खो सकता था।", "Par Rohan bach gaya, kyunki usne sirf utna lagaya, jitna kho sakta tha."),
("आप होते तो? Buy the dip, या दूर? Comment करो!", "Aap hote toh? Buy the dip, ya door? Comment karo!"),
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
