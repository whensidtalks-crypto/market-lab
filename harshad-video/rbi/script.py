# (devanagari for TTS, roman captions); tokens align 1:1, "_" glues words.
LINES = [
("[excited] आपकी EMI बढ़ने वाली है!", "Aapki EMI badhne wali hai!"),
("RBI ने आज repo rate सीधा आधा_percent बढ़ा दिया।", "RBI ne aaj repo rate seedha 0.5% badha diya."),
("साढ़े_पाँच से सीधा छह_percent. लगातार दूसरी बार। [pause]", "5.5% se seedha 6%. Lagataar doosri baar."),
("[serious] वजह? महंगाई छह_percent के पार। खाना और petrol, सब महंगा।", "Wajah? Mehngai 6% ke paar. Khana aur petrol, sab mehnga."),
("अब आप पर असर। पचास_लाख का home loan, बीस साल, तो EMI करीब सोलह_सौ_रुपये महीना ज़्यादा।", "Ab aap par asar. ₹50_lakh ka home loan, 20 saal, to EMI kareeb ₹1,600 mahina zyada."),
("यानी साल का लगभग उन्नीस_हज़ार extra. Car और personal loan भी महंगे होंगे। [pause]", "Yaani saal ka lagbhag ₹19,000 extra. Car aur personal loan bhi mehnge honge."),
("[warmly] अच्छी खबर? FD rates बढ़ सकते हैं।", "Achhi khabar? FD rates badh sakte hain."),
("तो क्या करें? Floating loan है, तो थोड़ा prepay करो। FD करनी है, तो ऊँचे rates पर lock करो।", "To kya karein? Floating loan hai, to thoda prepay karo. FD karni hai, to oonche rates par lock karo."),
("Follow करो, ऐसे ही simple money updates के लिए।", "Follow karo, aise hi simple money updates ke liye."),
]
if __name__ == "__main__":
    bad = 0
    for d, r in LINES:
        dt = [t for t in d.split() if not t.startswith("[")]
        if len(dt) != len(r.split()):
            bad += 1; print("MISMATCH", dt, r.split())
    tts = " ".join(d.replace("_", " ") for d, _ in LINES)
    print(len(tts), "chars", "bad", bad)
    open("rbi/tts.txt", "w").write(tts)
