# ~2 min long-form (16:9): "Aapki LIC policy aapko kitna de rahi hai?" Endowment vs term + SIP, told through Rohan.
# Devanagari for TTS, roman for captions; tokens align 1:1, "_" glues words. PARTS splits TTS calls.
LINES = [
("रुको! ये कागज़ आपके घर की अलमारी में भी पड़ा होगा।", "Ruko! Ye kaagaz aapke ghar ki almaari mein bhi pada hoga."),
("और ये चुपचाप आपके तेरह_लाख तक खा रहा है!", "Aur ye chupchaap aapke ₹13_lakh tak kha raha hai!"),
("घर वाले कहते हैं, 'पैसा double हो जाएगा!'", "Ghar waale kehte hain, 'paisa double ho jaayega!'"),
("हाँ, double होता है... पर बीस साल में। यानी सालाना सिर्फ़ छह_परसेंट!", "Haan, double hota hai... par 20 saal mein. Yaani saalana sirf 6%!"),
("मिलो Rohan से। तीस साल का, पहली नौकरी।", "Milo Rohan se. 30 saal ka, pehli naukri."),
("Uncle आए और बोले, बेटा, एक policy ले लो। बीमा भी, बचत भी!", "Uncle aaye aur bole, beta, ek policy le lo. Bima bhi, bachat bhi!"),
("Premium? पचास_हज़ार हर साल, बीस साल तक।", "Premium? ₹50,000 har saal, 20 saal tak."),
("Cover? सिर्फ़ दस_लाख।", "Cover? Sirf ₹10_lakh."),
("बीस साल बाद मिलेंगे, लगभग बीस_लाख।", "20 saal baad milenge, lagbhag ₹20_lakh."),
("सुनने में बड़ा लगता है ना? पर इसमें छुपे हैं तीन झटके।", "Sunne mein bada lagta hai na? Par isme chhupe hain teen jhatke."),
("झटका नंबर एक: return. दस_लाख के बीस_लाख, यानी सालाना सिर्फ़ छह_परसेंट के आस_पास। Bank FD जितना!", "Jhatka number 1: return. ₹10_lakh ke ₹20_lakh, yaani saalana sirf 6% ke aas_paas. Bank FD jitna!"),
("झटका नंबर दो: महँगाई। बीस साल बाद के बीस_लाख, आज के सिर्फ़ छह_लाख जितने!", "Jhatka number 2: mehngai. 20 saal baad ke ₹20_lakh, aaj ke sirf ₹6_lakh jitne!"),
("झटका नंबर तीन: बीमा। Rohan को कुछ हो गया, तो family को सिर्फ़ दस_लाख। क्या इतने में घर चलेगा?", "Jhatka number 3: bima. Rohan ko kuch ho gaya, toh family ko sirf ₹10_lakh. Kya itne mein ghar chalega?"),
("अब देखो दूसरा रास्ता।", "Ab dekho doosra raasta."),
("Rohan लेता है एक_करोड़ का term_insurance. Premium? लगभग दस_हज़ार साल का।", "Rohan leta hai ₹1_crore ka term_insurance. Premium? Lagbhag ₹10,000 saal ka."),
("बचे चालीस_हज़ार... यानी हर महीने तीन_हज़ार_तीन_सौ_तैंतीस, एक index_fund SIP में।", "Bache ₹40,000, yaani har mahine ₹3,333, ek index_fund SIP mein."),
("बीस साल बाद, बारह_परसेंट return पे, तैंतीस_लाख। दस_परसेंट पे भी, पच्चीस_लाख!", "20 saal baad, 12% return pe, ₹33_lakh. 10% pe bhi, ₹25_lakh!"),
("और बीमा? दस_लाख नहीं, पूरे एक_करोड़! दस गुना!", "Aur bima? ₹10_lakh nahi, poore ₹1_crore! Das guna!"),
("वही पचास_हज़ार। तेरह_लाख तक ज़्यादा पैसा, और दस गुना सुरक्षा।", "Wahi ₹50,000. ₹13_lakh tak zyada paisa, aur das guna suraksha."),
("हाँ, endowment में guarantee है, और SIP में market का risk है।", "Haan, endowment mein guarantee hai, aur SIP mein market ka risk hai."),
("पर बीस साल जैसे लंबे time में, equity ने अक्सर FD को पीछे छोड़ा है।", "Par 20 saal jaise lambe time mein, equity ne aksar FD ko peeche chhoda hai."),
("और एक कड़वा सच: तीन में से एक से ज़्यादा policies, पाँच साल भी नहीं चलतीं।", "Aur ek kadwa sach: 3 mein se 1 se zyada policies, 5 saal bhi nahi chaltin."),
("और surrender करने पे, भारी नुकसान।", "Aur surrender karne pe, bhaari nuksaan."),
("तो rule simple है: insurance को insurance रहने दो, investment को investment.", "Toh rule simple hai: insurance ko insurance rehne do, investment ko investment."),
("पहले term_plan, फिर SIP.", "Pehle term_plan, phir SIP."),
("और हाँ, पुरानी policy बंद करने से पहले, calculation करो, या advisor से पूछो।", "Aur haan, purani policy band karne se pehle, calculation karo, ya advisor se poochho."),
("आपके घर में कितनी policies हैं? Comment में बताओ, और ये video पापा को ज़रूर भेजो!", "Aapke ghar mein kitni policies hain? Comment mein batao, aur ye video papa ko zaroor bhejo!"),
]
PARTS = [(0, 10), (10, 19), (19, 27)]  # line ranges per TTS call
if __name__ == "__main__":
    bad = 0
    for d, r in LINES:
        dt = [t for t in d.split() if not t.startswith("[")]
        if len(dt) != len(r.split()):
            bad += 1; print("MISMATCH", len(dt), len(r.split()), dt, r.split())
    for i, (a, b) in enumerate(PARTS):
        open(f"policy/tts{i}.txt", "w").write(" ".join(d.replace("_", " ") for d, _ in LINES[a:b]))
    tts = " ".join(d.replace("_", " ") for d, _ in LINES)
    open("policy/tts.txt", "w").write(tts)
    print(len(tts), "chars", sum(len(r.split()) for _, r in LINES), "words", "bad", bad)
