# (devanagari for TTS, roman captions); tokens align 1:1, "_" glues words.
LINES = [
("[excited] सोचो, अगर हर घर में पैसे छपने लगें, तो क्या होगा?", "Socho, agar har ghar mein paise chhapne lagein, to kya hoga?"),
("India में ये सच में हुआ था।", "India mein ye sach mein hua tha."),
("[storytelling] साल तेरह_सौ_उनतीस, दिल्ली. Sultan मुहम्मद_बिन_तुग़लक़ ने चाँदी के सिक्के हटाकर, ताँबे और पीतल के सिक्के चला दिए।", "Saal 1329, Delhi. Sultan Muhammad_bin_Tughlaq ne chaandi ke sikke hatakar, taambe aur peetal ke sikke chala diye."),
("Order था, इन्हें चाँदी जितना ही मानो।", "Order tha, inhein chaandi jitna hi maano."),
("[pause] पर एक दिक्कत थी। ताँबा तो हर कारीगर के पास था।", "Par ek dikkat thi. Taamba to har kaarigar ke paas tha."),
("लोगों ने घर पर ही नकली सिक्के बनाने शुरू कर दिए। इतिहासकार लिखते हैं, हर घर एक टकसाल बन गया।", "Logon ne ghar par hi nakli sikke banane shuru kar diye. Itihaaskaar likhte hain, har ghar ek taksaal ban gaya."),
("बाज़ार नकली सिक्कों से भर गया, और उनकी value मिट्टी हो गई।", "Bazaar nakli sikkon se bhar gaya, aur unki value mitti ho gayi."),
("[serious] आखिर में Sultan को हर सिक्का, असली हो या नकली, सोने_चाँदी में बदलना पड़ा।", "Aakhir mein Sultan ko har sikka, asli ho ya nakli, sone-chaandi mein badalna pada."),
("सिर्फ़ तीन साल में, ये experiment ख़त्म।", "Sirf teen saal mein, ye experiment khatam."),
("[pause] [excited] अब twist सुनो। आज भी पैसा थोड़ा_थोड़ा ऐसे ही गलता है। बस धीरे।", "Ab twist suno. Aaj bhi paisa thoda-thoda aise hi galta hai. Bas dheere."),
("इसे कहते हैं महंगाई। अभी करीब छह_percent.", "Ise kehte hain mehngai. Abhi kareeb 6%."),
("और savings account देता है सिर्फ़ ढाई_percent.", "Aur savings account deta hai sirf 2.5%."),
("मतलब, एक_लाख रुपये बारह साल account में रखो, तो उनकी असली कीमत रह जाएगी करीब सड़सठ_हज़ार!", "Matlab, ₹1_lakh rupaye 12 saal account mein rakho, to unki asli keemat reh jayegi kareeb ₹67,000!"),
("Tughlaq के ज़माने में नकली सिक्के, आज महंगाई। नतीजा वही।", "Tughlaq ke zamaane mein nakli sikke, aaj mehngai. Nateeja wahi."),
("[warmly] बचना है? Emergency fund रखो, बाकी पैसा महंगाई से तेज़ बढ़ने वाली जगह लगाओ।", "Bachna hai? Emergency fund rakho, baaki paisa mehngai se tez badhne wali jagah lagao."),
("अगली कहानी चाहिए? Follow करो, mint_with_sid.", "Agli kahani chahiye? Follow karo, @mintwithsid."),
]
if __name__ == "__main__":
    bad = 0
    for d, r in LINES:
        dt = [t for t in d.split() if not t.startswith("[")]
        if len(dt) != len(r.split()):
            bad += 1; print("MISMATCH", len(dt), len(r.split()), dt, r.split())
    tts = " ".join(d.replace("_", " ") for d, _ in LINES)
    print(len(tts), "chars", "bad", bad)
    open("tughlaq/tts.txt", "w").write(tts)
