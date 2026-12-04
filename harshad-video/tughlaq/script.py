# Long version (~2.5 min, Gemini Charon). (devanagari for TTS, roman captions); tokens align 1:1, "_" glues words.
LINES = [
("सोचो, अगर हर घर में पैसे छपने लगें, तो क्या होगा?", "Socho, agar har ghar mein paise chhapne lagein, to kya hoga?"),
("India में ये सच में हुआ था। और नतीजा? पूरा बाज़ार मिट्टी।", "India mein ye sach mein hua tha. Aur nateeja? Poora bazaar mitti."),
("ये कहानी है एक ऐसे Sultan की, जिसे लोग genius भी कहते थे, और पागल भी।", "Ye kahani hai ek aise Sultan ki, jise log genius bhi kehte the, aur paagal bhi."),
("साल तेरह_सौ_उनतीस, दिल्ली. Sultan मुहम्मद_बिन_तुग़लक़.", "Saal 1329, Delhi. Sultan Muhammad_bin_Tughlaq."),
("वही Sultan, जिसने कुछ साल पहले पूरी राजधानी, दिल्ली से दौलताबाद shift करवा दी थी।", "Wahi Sultan, jisne kuch saal pehle poori rajdhani, Delhi se Daulatabad shift karwa di thi."),
("उसने सुना था कि China में लोग काग़ज़ के नोट से व्यापार करते हैं।", "Usne suna tha ki China mein log kaagaz ke note se vyapaar karte hain."),
("तो उसने सोचा, हम भी कुछ नया करते हैं।", "To usne socha, hum bhi kuch naya karte hain."),
("चाँदी के सिक्के हटाकर, ताँबे और पीतल के सिक्के चला दिए।", "Chaandi ke sikke hatakar, taambe aur peetal ke sikke chala diye."),
("Order था, इन्हें चाँदी के टंके जितना ही मानो।", "Order tha, inhein chaandi ke tanke jitna hi maano."),
("Idea सुनने में smart था। आज भी हमारे सिक्कों में उतनी धातु नहीं होती, जितनी उन पर लिखी कीमत।", "Idea sunne mein smart tha. Aaj bhi hamare sikkon mein utni dhaatu nahi hoti, jitni un par likhi keemat."),
("पर एक बहुत बड़ी दिक्कत थी।", "Par ek bahut badi dikkat thi."),
("China के नोट पर सरकार का कड़ा control था। यहाँ सिक्कों पर कोई security नहीं।", "China ke note par sarkaar ka kada control tha. Yahan sikkon par koi security nahi."),
("ताँबा तो हर कारीगर के पास था, और शाही सिक्का और घर का बना सिक्का, दिखने में एक जैसे।", "Taamba to har kaarigar ke paas tha, aur shaahi sikka aur ghar ka bana sikka, dikhne mein ek jaise."),
("फिर क्या, लोगों ने घर पर ही सिक्के बनाने शुरू कर दिए। इतिहासकार लिखते हैं, हर घर एक टकसाल बन गया।", "Phir kya, logon ne ghar par hi sikke banane shuru kar diye. Itihaaskaar likhte hain, har ghar ek taksaal ban gaya."),
("और फिर वही हुआ, जो economics कहता है।", "Aur phir wahi hua, jo economics kehta hai."),
("लोगों ने असली सोना_चाँदी घर में छुपा लिया, और tax भरने लगे ताँबे के सिक्कों से।", "Logon ne asli sona-chaandi ghar mein chhupa liya, aur tax bharne lage taambe ke sikkon se."),
("इसे कहते हैं, बुरा पैसा, अच्छे पैसे को बाज़ार से भगा देता है।", "Ise kehte hain, bura paisa, achhe paise ko bazaar se bhaga deta hai."),
("बाहर के व्यापारी ये सिक्के लेने से मना करने लगे।", "Baahar ke vyapaari ye sikke lene se mana karne lage."),
("बाज़ार नकली सिक्कों से भर गया। बरनी लिखते हैं, इन सिक्कों की कीमत मिट्टी के ढेले से भी कम हो गई।", "Bazaar nakli sikkon se bhar gaya. Barani likhte hain, in sikkon ki keemat mitti ke dhele se bhi kam ho gayi."),
("आखिर में Sultan को हार माननी पड़ी। हर सिक्का, असली हो या नकली, ख़ज़ाने से सोने_चाँदी में बदला गया।", "Aakhir mein Sultan ko haar maanni padi. Har sikka, asli ho ya nakli, khazaane se sone-chaandi mein badla gaya."),
("कहते हैं, ताँबे के सिक्कों के ढेर सालों तक पड़े रहे।", "Kehte hain, taambe ke sikkon ke dher saalon tak pade rahe."),
("सिर्फ़ तीन साल में, ये experiment ख़त्म।", "Sirf teen saal mein, ye experiment khatam."),
("अब twist सुनो। ये कहानी सात_सौ साल पुरानी नहीं, आज की भी है।", "Ab twist suno. Ye kahani 700 saal purani nahi, aaj ki bhi hai."),
("आज भी पैसा थोड़ा_थोड़ा ऐसे ही गलता है। बस धीरे, इतना धीरे कि दिखता नहीं।", "Aaj bhi paisa thoda-thoda aise hi galta hai. Bas dheere, itna dheere ki dikhta nahi."),
("इसे कहते हैं महंगाई।", "Ise kehte hain mehngai."),
("जब बाज़ार में पैसा, चीज़ों से तेज़ बढ़ता है, तो हर चीज़ महंगी होती जाती है।", "Jab bazaar mein paisa, cheezon se tez badhta hai, to har cheez mehngi hoti jaati hai."),
("इसीलिए RBI का target है, महंगाई को करीब चार_percent पर रखना।", "Isiliye RBI ka target hai, mehngai ko kareeb 4% par rakhna."),
("पर अभी महंगाई है करीब छह_percent.", "Par abhi mehngai hai kareeb 6%."),
("और savings account देता है सिर्फ़ ढाई_percent.", "Aur savings account deta hai sirf 2.5%."),
("एक आसान trick: बहत्तर को महंगाई से भाग दो। बहत्तर बटा छह, बारह।", "Ek aasaan trick: 72 ko mehngai se bhaag do. 72 ÷ 6, 12."),
("मतलब हर बारह साल में, चीज़ों के दाम double.", "Matlab har 12 saal mein, cheezon ke daam double."),
("तो अगर एक_लाख_रुपये बारह साल account में रखो, वो बढ़कर होंगे करीब एक_लाख_चौंतीस_हज़ार।", "To agar ₹1_lakh 12 saal account mein rakho, wo badhkar honge kareeb ₹1,34,000."),
("पर दाम हो चुके होंगे दुगने। यानी असली कीमत, करीब सड़सठ_हज़ार!", "Par daam ho chuke honge dugne. Yaani asli keemat, kareeb ₹67,000!"),
("Tughlaq के ज़माने में नकली सिक्के, आज महंगाई। तरीका अलग, नतीजा वही।", "Tughlaq ke zamaane mein nakli sikke, aaj mehngai. Tareeka alag, nateeja wahi."),
("तो बचें कैसे? तीन बातें याद रखो।", "To bachein kaise? Teen baatein yaad rakho."),
("पहली, emergency fund. तीन से छह महीने का खर्च, safe और आसानी से निकलने वाली जगह।", "Pehli, emergency fund. Teen se chhah mahine ka kharch, safe aur aasaani se nikalne wali jagah."),
("दूसरी, हमेशा असली return देखो। return में से महंगाई घटाओ।", "Doosri, hamesha asli return dekho. Return mein se mehngai ghatao."),
("तीसरी, लंबे समय का पैसा ऐसी जगह लगाओ, जो महंगाई से तेज़ बढ़ सके, अपना risk समझकर।", "Teesri, lambe samay ka paisa aisi jagah lagao, jo mehngai se tez badh sake, apna risk samajhkar."),
("अब बताओ, Tughlaq पागल था, या अपने time से आगे? Comment करो।", "Ab batao, Tughlaq paagal tha, ya apne time se aage? Comment karo."),
("और ऐसी ही इतिहास वाली money stories के लिए, follow करो, mint_with_sid.", "Aur aisi hi itihaas wali money stories ke liye, follow karo, @mintwithsid."),
]
if __name__ == "__main__":
    bad = 0
    for d, r in LINES:
        dt = [t for t in d.split() if not t.startswith("[")]
        if len(dt) != len(r.split()):
            bad += 1; print("MISMATCH", len(dt), len(r.split()), dt, r.split())
    tts = " ".join(d.replace("_", " ") for d, _ in LINES)
    print(len(tts), "chars", len(tts.split()), "words", "bad", bad)
    open("tughlaq/tts.txt", "w").write(tts)
