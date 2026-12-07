# 30 s reel: Warren Buffett (d. 1 Dec 2026) - 99% of wealth after 50. Devanagari for TTS, roman captions; tokens align 1:1, "_" glues words.
LINES = [
("दुनिया के सबसे बड़े investor का निन्यानवे_परसेंट पैसा... पचास के बाद बना!", "Duniya ke sabse bade investor ka 99% paisa, 50 ke BAAD bana!"),
("एक December को Warren_Buffett चले गए, छियानवे साल की उम्र में।", "1 December ko Warren_Buffett chale gaye, 96 saal ki umar mein."),
("पीछे छोड़ गए, एक_सौ_साठ_billion_डॉलर... और एक सबक।", "Peeche chhod gaye $160_billion, aur ek sabak."),
("ग्यारह साल में पहला share खरीदा।", "11 saal mein pehla share khareeda."),
("तीस की उम्र में? सिर्फ़ एक_million_डॉलर।", "30 ki umar mein? Sirf $1_million."),
("छप्पन पे, पहली बार billionaire.", "56 pe, pehli baar billionaire."),
("और फिर? पैसा rocket बन गया!", "Aur phir? Paisa rocket ban gaya!"),
("क्योंकि compounding का असली जादू, आख़िरी सालों में होता है।", "Kyunki compounding ka asli jaadu, aakhri saalon mein hota hai."),
("सोचो, अगर वो तीस पे शुरू करते, और साठ पे रुक जाते... तो सिर्फ़ बारह_million_डॉलर!", "Socho, agar woh 30 pe shuru karte, aur 60 pe ruk jaate, toh sirf $12_million!"),
("Secret genius नहीं था। Secret था... TIME!", "Secret genius nahi tha. Secret tha, TIME!"),
("चौरासी साल, compounding को कभी नहीं रोका।", "84 saal, compounding ko kabhi nahi roka."),
("आपके पास Buffett जैसा दिमाग़ ना हो... पर time है।", "Aapke paas Buffett jaisa dimaag na ho, par time hai."),
("तो आज शुरू करो, छोटा ही सही, और बीच में मत रोको।", "Toh aaj shuru karo, chhota hi sahi, aur beech mein mat roko."),
("आप किस उम्र में शुरू कर रहे हो? Comment करो!", "Aap kis umar mein shuru kar rahe ho? Comment karo!"),
("Thank_you, Warren_Buffett.", "Thank_you, Warren_Buffett."),
]
if __name__ == "__main__":
    bad = 0
    for d, r in LINES:
        dt = [t for t in d.split() if not t.startswith("[")]
        if len(dt) != len(r.split()):
            bad += 1; print("MISMATCH", len(dt), len(r.split()), dt, r.split())
    tts = " ".join(d.replace("_", " ") for d, _ in LINES)
    print(len(tts), "chars", len(tts.split()), "words", "bad", bad)
    open("buffett/tts.txt", "w").write(tts)
