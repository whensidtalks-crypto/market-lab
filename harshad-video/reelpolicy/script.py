# Reel v2 (9:16, <50 s): cold open on a fight. Rohan stops Uncle mid-sale; quick-fire numbers; Uncle flips; Sid closes.
# Each line is voiced separately in its speaker's voice. Devanagari for TTS, roman for captions ("_" glues words).
SPK = {"U": ("Charon", "a loud, dramatic, pushy Indian uncle (55) who is sure he is right; quick-tempered"),
       "R": ("Puck", "a sharp, quick-witted Indian guy of 30 shutting down bad advice with numbers; fast and confident"),
       "S": ("Algenib", "an energetic Hinglish finance creator closing a reel; fast, punchy, smiling")}
DIALOG = [
("R", "Uncle, रुको! ये LIC policy आपके तेरह_लाख खा जाएगी!", "Uncle, ruko! Ye LIC policy aapke ₹13_lakh kha jaayegi!"),
("U", "क्या?! अरे LIC है, बीस साल में पैसा double!", "Kya?! Arre LIC hai, 20 saal mein paisa double!"),
("R", "बीस साल में double? मतलब सालाना सिर्फ़ छह_परसेंट. FD जितना!", "20 saal mein double? Matlab saalana sirf 6%. FD jitna!"),
("U", "पर guarantee है! और दस_लाख का बीमा भी!", "Par guarantee hai! Aur ₹10_lakh ka bima bhi!"),
("R", "दस_लाख? आज के खर्चे में family दो साल भी नहीं चलेगी!", "₹10_lakh? Aaj ke kharche mein family do saal bhi nahi chalegi!"),
("U", "तो smart boy, तू क्या करेगा?", "Toh smart boy, tu kya karega?"),
("R", "वही पचास_हज़ार! दस_हज़ार में एक_करोड़ का term_plan. बाकी SIP में!", "Wahi ₹50,000! ₹10,000 mein ₹1_crore ka term_plan. Baaki SIP mein!"),
("U", "और बीस साल बाद?", "Aur 20 saal baad?"),
("R", "लगभग तैंतीस_लाख! और बीमा? दस गुना!", "Lagbhag ₹33_lakh! Aur bima? Das guna!"),
("U", "बेटा... एक form मुझे भी देना।", "Beta... ek form mujhe bhi dena."),
("S", "Insurance अलग, investment अलग! पहले term_plan, फिर SIP. पुरानी policy बंद करने से पहले calculation ज़रूर करो। ये reel uncle को भेजो!", "Insurance alag, investment alag! Pehle term_plan, phir SIP. Purani policy band karne se pehle calculation zaroor karo. Ye reel uncle ko bhejo!"),
]
LINES = [(d, r) for _, d, r in DIALOG]
if __name__ == "__main__":
    bad = 0
    for i, (sp, d, r) in enumerate(DIALOG):
        if len(d.split()) != len(r.split()):
            bad += 1; print("MISMATCH", i, d, r)
        open(f"reelpolicy/lines/l{i:02d}.txt", "w").write(d.replace("_", " "))
    print(len(DIALOG), "lines", sum(len(r.split()) for _, _, r in DIALOG), "words", "bad", bad)
