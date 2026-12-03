# Parallel script: each line = (devanagari for TTS, roman captions). Tokens align 1:1;
# "_" glues several spoken words into one caption token.
LINES = [
("[dramatically] दो दोस्त। एक ही दिन, एक ही SIP.", "Do dost. Ek hi din, ek hi SIP."),
("लेकिन बीस साल बाद, एक के पास था साढ़े_उनचास_लाख... और दूसरे के पास सिर्फ़ तैंतालीस_लाख।", "Lekin 20 saal baad, ek ke paas tha ₹49.5_lakh... aur doosre ke paas sirf ₹43_lakh."),
("और ये छह_लाख का फ़र्क आया... सिर्फ़ एक ग़लती से। [pause]", "Aur ye ₹6_lakh ka fark aaya... sirf ek galti se."),
("[warmly] ये हैं राहुल और अमन। साल दो_हज़ार_पंद्रह। दोनों पच्चीस साल के, पहली नौकरी, पहली salary.", "Ye hain Rahul aur Aman. Saal 2015. Dono 25 saal ke, pehli naukri, pehli salary."),
("दोनों ने साथ में decide किया, हर महीने पाँच_हज़ार_रुपये की SIP. Same fund, same date.", "Dono ne saath mein decide kiya, har mahine ₹5,000 ki SIP. Same fund, same date."),
("पाँच साल तक सब मस्त चला। तीन_लाख लगाए, और portfolio पहुँच गया चार_लाख के पार। [pause]", "Paanch saal tak sab mast chala. ₹3_lakh lagaye, aur portfolio pahunch gaya ₹4_lakh ke paar."),
("[serious] फिर आया March दो_हज़ार_बीस। COVID. Lockdown. और market... धड़ाम।", "Phir aaya March 2020. COVID. Lockdown. Aur market... dhadaam."),
("कुछ ही हफ़्तों में Nifty लगभग अड़तीस_percent गिर गया।", "Kuch hi hafton mein Nifty lagbhag 38% gir gaya."),
("अमन ने app खोला। पूरा portfolio लाल। हर channel पे एक ही news, market और गिरेगा।", "Aman ne app khola. Poora portfolio laal. Har channel pe ek hi news, market aur girega."),
("अमन डर गया। उसने सोचा, जब तक market ठीक नहीं होता, SIP बंद। और उसने SIP रोक दी।", "Aman dar gaya. Usne socha, jab tak market theek nahi hota, SIP band. Aur usne SIP rok di."),
("राहुल का portfolio भी उतना ही गिरा था। लेकिन राहुल ने एक बात समझी।", "Rahul ka portfolio bhi utna hi gira tha. Lekin Rahul ne ek baat samjhi."),
("जब market गिरता है, तो उन्हीं पाँच_हज़ार में ज़्यादा units मिलती हैं। सेल लगी है... दुकान बंद मत करो। [pause]", "Jab market girta hai, to unhi ₹5,000 mein zyada units milti hain. Sale lagi hai... dukaan band mat karo."),
("[excited] और फिर? Market ने U-turn लिया। दो_हज़ार_बीस खत्म होने से पहले ही Nifty नए high पे था।", "Aur phir? Market ne U-turn liya. 2020 khatam hone se pehle hi Nifty naye high pe tha."),
("और दो_हज़ार_इक्कीस आते-आते, Nifty अठारह_हज़ार के पार।", "Aur 2021 aate-aate, Nifty 18,000 ke paar."),
("राहुल ने crash में सस्ते units खरीदे थे। और अमन? वो सोचता रहा, थोड़ा और wait करता हूँ।", "Rahul ne crash mein saste units kharide the. Aur Aman? Wo sochta raha, thoda aur wait karta hoon."),
("दो साल बाद, दो_हज़ार_बाईस में, उसने SIP दोबारा शुरू की। जब market पहले ही ऊपर जा चुका था। [pause]", "Do saal baad, 2022 mein, usne SIP dobara shuru ki. Jab market pehle hi upar ja chuka tha."),
("[dramatically] अब fast forward. दो_हज़ार_पैंतीस। दोनों पैंतालीस साल के।", "Ab fast forward. 2035. Dono 45 saal ke."),
("राहुल ने कुल लगाए बारह_लाख। आज value, लगभग साढ़े_उनचास_लाख।", "Rahul ne kul lagaye ₹12_lakh. Aaj value, lagbhag ₹49.5_lakh."),
("अमन ने लगाए दस_लाख_अस्सी_हज़ार। Value, सिर्फ़ तैंतालीस_लाख।", "Aman ne lagaye ₹10.8_lakh. Value, sirf ₹43_lakh."),
("सोचो। अमन ने चौबीस किश्तें रोककर एक_लाख_बीस_हज़ार बचाए... और गँवा दिए छह_लाख से ज़्यादा। [pause]", "Socho. Aman ne 24 kishtein rokkar ₹1.2_lakh bachaye... aur ganwa diye ₹6_lakh se zyada."),
("Same salary, same fund, same SIP. फ़र्क सिर्फ़ एक decision का।", "Same salary, same fund, same SIP. Fark sirf ek decision ka."),
("[serious] SIP का असली दुश्मन market crash नहीं है... हमारा डर है।", "SIP ka asli dushman market crash nahi hai... humara dar hai."),
("Crash में SIP मत रोको। हो सके, तो बढ़ाओ। क्योंकि SIP का असली काम... तभी शुरू होता है। [pause]", "Crash mein SIP mat roko. Ho sake, to badhao. Kyunki SIP ka asli kaam... tabhi shuru hota hai."),
("[warmly] तो आप बताओ, आप राहुल हो या अमन? Comments में लिखो। और ऐसी ही money stories के लिए subscribe करो।", "To aap batao, aap Rahul ho ya Aman? Comments mein likho. Aur aisi hi money stories ke liye subscribe karo."),
]
if __name__ == "__main__":
    import re
    for d, r in LINES:
        dt = [t for t in d.split() if not t.startswith("[")]
        rt = r.split()
        if len(dt) != len(rt):
            print("MISMATCH", len(dt), len(rt), "\n ", dt, "\n ", rt)
    tts = " ".join(d.replace("_", " ") for d, _ in LINES)
    print(len(tts), "chars;", sum(len(r.split()) for _, r in LINES), "caption tokens")
    open("tts.txt", "w").write(tts)
