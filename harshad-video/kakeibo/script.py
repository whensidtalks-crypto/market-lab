# (devanagari for TTS, roman captions); tokens align 1:1, "_" glues words.
LINES = [
("[excited] सैलरी पचास_हज़ार, फिर भी बीस_तारीख तक wallet खाली!", "Salary ₹50,000, phir bhi 20_tareekh tak wallet khaali!"),
("ये है Rohan. और Japan में एक दादाजी, उतनी ही कमाई में, हर महीने बारह_हज़ार बचा लेते हैं।", "Ye hai Rohan. Aur Japan mein ek dadaji, utni hi kamai mein, har mahine ₹12,000 bacha lete hain."),
("उनका secret? एक छोटी_सी notebook. [pause]", "Unka secret? Ek chhoti_si notebook."),
("[storytelling] Rohan की कहानी, हर किसी की कहानी है।", "Rohan ki kahani, har kisi ki kahani hai."),
("Salary आते ही, Swiggy, online sale, weekend party... UPI पर बस tap, tap, tap.", "Salary aate hi, Swiggy, online sale, weekend party... UPI par bas tap, tap, tap."),
("महीने के end में Priya पूछती है, पैसा गया कहाँ? और Rohan के पास कोई जवाब नहीं।", "Mahine ke end mein Priya poochti hai, paisa gaya kahan? Aur Rohan ke paas koi jawab nahi."),
("[warmly] तभी मिलते हैं नए पड़ोसी, Tanaka-san.", "Tabhi milte hain naye padosi, Tanaka-san."),
("वो notebook दिखाते हैं: Kakeibo. मतलब, घर के खर्च का हिसाब।", "Wo notebook dikhate hain: Kakeibo. Matlab, ghar ke kharch ka hisaab."),
("इसे उन्नीस_सौ_चार में Japan की पहली महिला journalist, Hani Motoko ने बनाया था।", "Ise 1904 mein Japan ki pehli mahila journalist, Hani Motoko ne banaya tha."),
("[pause] Rule नंबर_एक: महीने की शुरुआत में, पहले saving का target लिखो, फिर खर्च करो।", "Rule number_1: Mahine ki shuruaat mein, pehle saving ka target likho, phir kharch karo."),
("Rule नंबर_दो: हर खर्च को चार डिब्बों में डालो।", "Rule number_2: Har kharch ko chaar dibbon mein daalo."),
("ज़रूरत, जैसे rent और राशन। शौक, जैसे Swiggy और shopping.", "Zaroorat, jaise rent aur ration. Shauk, jaise Swiggy aur shopping."),
("Culture, जैसे किताबें और courses. और अचानक के खर्च, जैसे doctor या repair.", "Culture, jaise kitaabein aur courses. Aur achanak ke kharch, jaise doctor ya repair."),
("Rule नंबर_तीन: हर खर्च हाथ से लिखो। लिखते वक़्त दर्द होता है, और वही दर्द फालतू खर्च रोकता है।", "Rule number_3: Har kharch haath se likho. Likhte waqt dard hota hai, aur wahi dard faltu kharch rokta hai."),
("और महीने के end में, खुद से चार सवाल पूछो।", "Aur mahine ke end mein, khud se chaar sawaal poocho."),
("कितना कमाया? कितना बचाना था? कितना खर्च किया? और अगले महीने कैसे सुधारोगे?", "Kitna kamaya? Kitna bachana tha? Kitna kharch kiya? Aur agle mahine kaise sudharoge?"),
("[excited] Rohan ने try किया। पहले महीने, शौक पर अठारह_हज़ार! बचत सिर्फ़ दो_हज़ार।", "Rohan ne try kiya. Pehle mahine, shauk par ₹18,000! Bachat sirf ₹2,000."),
("छह महीने बाद? शौक घटकर नौ_हज़ार, और बचत, पूरे बारह_हज़ार!", "Chhah mahine baad? Shauk ghatkar ₹9,000, aur bachat, poore ₹12,000!"),
("Salary वही, life वही। बस हिसाब बदला।", "Salary wahi, life wahi. Bas hisaab badla."),
("[serious] और Tanaka-san ने कहा, अब ये बारह_हज़ार SIP में डालो।", "Aur Tanaka-san ne kaha, ab ye ₹12,000 SIP mein daalo."),
("बारह_percent return पर, पंद्रह साल में, करीब साठ_लाख!", "12% return par, 15 saal mein, kareeb ₹60_lakh!"),
("एक notebook, और साठ_लाख का फ़र्क।", "Ek notebook, aur ₹60_lakh ka farq."),
("[warmly] तो comment में बताओ, आपका सबसे बड़ा शौक वाला खर्च क्या है?", "To comment mein batao, aapka sabse bada shauk wala kharch kya hai?"),
("और ऐसी ही money stories के लिए, subscribe करो, mint_with_sid.", "Aur aisi hi money stories ke liye, subscribe karo, @mintwithsid."),
]
if __name__ == "__main__":
    bad = 0
    for d, r in LINES:
        dt = [t for t in d.split() if not t.startswith("[")]
        if len(dt) != len(r.split()):
            bad += 1; print("MISMATCH", len(dt), len(r.split()), dt, r.split())
    tts = " ".join(d.replace("_", " ") for d, _ in LINES)
    print(len(tts), "chars", "bad", bad)
    open("kakeibo/tts.txt", "w").write(tts)
