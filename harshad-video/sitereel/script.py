# mintwithsid.com reel v3 (9:16, ~35 s, 2K): Rohan was about to book an ₹80 lakh flat; the site's ADVANCED calculators stop him, and he changes his plan.
# Numbers come from the site's own formulas (sitereel/calc.js, run against the live site's code on 2026-12-11):
#   Loan Eligibility (salary 80k, expenses 30k, save 20%, 9%, 20 y): bank may sanction ₹44.46 L, comfortable ₹37.79 L (EMI ₹34,000)
#   ₹80 L flat, 20% down, 8.75%, 20 y → EMI ₹56,557 (70.7% of ₹80k)
#   Rent vs Buy (₹80 L, rent ₹25k +5%/y, home +5%/y, invest 10%, 15 y): rent+invest ₹2.20 Cr vs buy ₹1.39 Cr → ₹81 L ahead
#   Emergency Fund (₹30k essentials, 1 dependent, private job, partial health cover): 7.5 months = ₹2.25 L
#   Life Insurance Need (28 → 60, ₹9.6 L/yr, 70%, goals ₹25 L, savings ₹5 L): ₹1.8 Cr extra term cover
# v3: simpler story, one clear message ("check the numbers on mintwithsid.com before a big money decision"), voiced as ONE take (single voice).
# Sid (Algenib) narrates. Devanagari for TTS, roman for captions; "_" glues words.
PARTS = [
 [("रोहन अस्सी_लाख का flat book करने वाला था. पर रुको! पहले numbers देखो.", "Rohan ₹80_lakh ka flat book karne wala tha. Par ruko! Pehle numbers dekho."),
  ("Salary अस्सी_हज़ार है, और EMI छप्पन_हज़ार. यानी salary का सत्तर_परसेंट सिर्फ़ EMI में जाएगा!", "Salary ₹80,000 hai, aur EMI ₹56,000. Yaani salary ka 70% sirf EMI mein jaayega!"),
  ("मिंट_विथ_सिड_डॉट_कॉम के Loan_Eligibility calculator ने बताया: bank चवालीस_लाख देगा, पर रोहन आराम से सिर्फ़ अड़तीस_लाख afford कर सकता है.", "mintwithsid.com ke Loan_Eligibility calculator ne bataya: bank ₹44_lakh dega, par Rohan aaram se sirf ₹38_lakh afford kar sakta hai."),
  ("और Rent_vs_Buy calculator ने दिखाया: अभी rent पे रहो और बचत invest करो, तो पंद्रह साल में इक्यासी_लाख ज़्यादा बनेंगे!", "Aur Rent_vs_Buy calculator ne dikhaya: abhi rent pe raho aur bachat invest karo, toh 15 saal mein ₹81_lakh zyada banenge!"),
  ("तो रोहन ने plan बदला. पहले emergency fund, फिर term insurance,", "Toh Rohan ne plan badla. Pehle emergency fund, phir term insurance,"),
  ("और हर महीने SIP. घर भी लेगा, पर अपने budget में.", "aur har mahine SIP. Ghar bhi lega, par apne budget mein."),
  ("आप भी कोई बड़ा decision लेने से पहले, मिंट_विथ_सिड_डॉट_कॉम पे free calculator से check करो!", "Aap bhi koi bada decision lene se pehle, mintwithsid.com pe free calculator se check karo!")],
]
LINES = [l for p in PARTS for l in p]
if __name__ == "__main__":
    bad = 0
    for i, (d, r) in enumerate(LINES):
        if len(d.split()) != len(r.split()):
            bad += 1; print("MISMATCH", i, len(d.split()), len(r.split()), d, "|", r)
    for k, p in enumerate(PARTS):
        open(f"sitereel/lines/p{k}.txt", "w").write(" ".join(d for d, _ in p).replace("_", " "))
    print(len(LINES), "lines", sum(len(r.split()) for _, r in LINES), "words, bad", bad)
