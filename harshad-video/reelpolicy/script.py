# Reel (9:16, ~60 s): Uncle vs Rohan argue about an LIC endowment policy; Sid closes.
# S (Sid) lines are cut from the long-form Algenib voiceover. Each U/R line is voiced separately (speaker voice), so line timing is exact. Devanagari for TTS, roman for captions.
SPK = {"U": ("Charon", "a warm, pushy, middle-aged Indian uncle giving advice; confident, a bit dramatic"),
       "R": ("Puck", "a smart, confident young Indian man of 30; friendly but sharp, explaining with numbers"),
       "S": ("Algenib", "an energetic Hinglish finance creator wrapping up a reel; punchy")}
DIALOG = [
("U", "बेटा Rohan, ये policy ले लो! बीस साल में पैसा double!", "Beta Rohan, ye policy le lo! 20 saal mein paisa double!"),
("R", "Double? Uncle, बीस साल में double मतलब... सालाना सिर्फ़ छह_परसेंट!", "Double? Uncle, 20 saal mein double matlab... saalana sirf 6%!"),
("R", "Bank FD जितना!", "Bank FD jitna!"),
("U", "अरे, पर guarantee तो है ना!", "Arre, par guarantee toh hai na!"),
("R", "Guarantee है, पर महँगाई? बीस साल बाद के बीस_लाख, आज के सिर्फ़ छह_लाख जितने!", "Guarantee hai, par mehngai? 20 saal baad ke ₹20_lakh, aaj ke sirf ₹6_lakh jitne!"),
("U", "हम्म... पर बीमा भी तो है! दस_लाख का!", "Hmm... par bima bhi toh hai! ₹10_lakh ka!"),
("R", "दस_लाख में family कितने साल चलेगी, uncle?", "₹10_lakh mein family kitne saal chalegi, uncle?"),
("U", "तो smart boy, तू क्या करेगा?", "Toh smart boy, tu kya karega?"),
("R", "वही पचास_हज़ार। दस_हज़ार में एक_करोड़ का term_insurance.", "Wahi ₹50,000. ₹10,000 mein ₹1_crore ka term_insurance."),
("R", "बाकी चालीस_हज़ार, index_fund SIP में।", "Baaki ₹40,000, index_fund SIP mein."),
("U", "और बीस साल बाद?", "Aur 20 saal baad?"),
("R", "बारह_परसेंट पे तैंतीस_लाख। दस_परसेंट पे भी पच्चीस_लाख!", "12% pe ₹33_lakh. 10% pe bhi ₹25_lakh!"),
("R", "और बीमा? पूरे एक_करोड़। दस गुना!", "Aur bima? Poore ₹1_crore. Das guna!"),
("U", "पर SIP में तो risk है!", "Par SIP mein toh risk hai!"),
("R", "हाँ, है। पर बीस साल में equity ने अक्सर FD को पीछे छोड़ा है।", "Haan, hai. Par 20 saal mein equity ne aksar FD ko peeche chhoda hai."),
("U", "बेटा, एक term_plan का form मुझे भी देना।", "Beta, ek term_plan ka form mujhe bhi dena."),
("S", "तो rule simple है: insurance को insurance रहने दो, investment को investment.", "Toh rule simple hai: insurance ko insurance rehne do, investment ko investment."),
("S", "पहले term_plan, फिर SIP.", "Pehle term_plan, phir SIP."),
("S", "और हाँ, पुरानी policy बंद करने से पहले, calculation करो, या advisor से पूछो।", "Aur haan, purani policy band karne se pehle, calculation karo, ya advisor se poochho."),
("S", "आपके घर में कितनी policies हैं? Comment में बताओ, और ये video पापा को ज़रूर भेजो!", "Aapke ghar mein kitni policies hain? Comment mein batao, aur ye video papa ko zaroor bhejo!"),
]
LINES = [(d, r) for _, d, r in DIALOG]
if __name__ == "__main__":
    bad = 0
    for i, (sp, d, r) in enumerate(DIALOG):
        if len(d.split()) != len(r.split()):
            bad += 1; print("MISMATCH", i, d, r)
        open(f"reelpolicy/lines/l{i:02d}.txt", "w").write(d.replace("_", " "))
    print(len(DIALOG), "lines", sum(len(r.split()) for _, _, r in DIALOG), "words", "bad", bad)
