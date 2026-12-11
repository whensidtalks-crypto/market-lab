# mintwithsid.com reel (9:16, ~35 s): story of Rohan and an ₹80 lakh flat, told through the site's ADVANCED calculators.
# Numbers come from the site's own formulas (sitereel/calc.js, run against the live site's code on 2026-12-11):
#   Loan Eligibility (salary 80k, expenses 30k, save 20%, 9%, 20 y): bank may sanction ₹44.46 L, comfortable ₹37.79 L (EMI ₹34,000)
#   ₹80 L flat, 20% down, 8.75%, 20 y → EMI ₹56,557 (70.7% of ₹80k)
#   Rent vs Buy (₹80 L, rent ₹25k +5%/y, home +5%/y, invest 10%, 15 y): rent+invest ₹2.20 Cr vs buy ₹1.39 Cr → ₹81 L ahead
#   Emergency Fund (₹30k essentials, 1 dependent, private job, partial health cover): 7.5 months = ₹2.25 L
#   Life Insurance Need (28 → 60, ₹9.6 L/yr, 70%, goals ₹25 L, savings ₹5 L): ₹1.8 Cr extra term cover
# Sid (Algenib) narrates. Devanagari for TTS, roman for captions; "_" glues words.
PARTS = [
 [("रोहन की salary अस्सी_हज़ार. और दिल आ गया, अस्सी_लाख के flat पे!", "Rohan ki salary ₹80,000. Aur dil aa gaya, ₹80_lakh ke flat pe!"),
  ("EMI? छप्पन_हज़ार महीना. Salary का सत्तर_परसेंट!", "EMI? ₹56,000 mahina. Salary ka 70%!"),
  ("फिर उसने खोला मिंट_विद_सिड_डॉट_कॉम.", "Phir usne khola mintwithsid.com.")],
 [("Loan_Eligibility calculator बोला: bank चवालीस_लाख देगा, पर तुम्हारा budget सिर्फ़ अड़तीस_लाख!", "Loan_Eligibility calculator bola: bank ₹44_lakh dega, par tumhara budget sirf ₹38_lakh!"),
  ("Rent_vs_Buy: पंद्रह साल rent पे रहो, बचत invest करो, तो इक्यासी_लाख ज़्यादा wealth!", "Rent_vs_Buy: 15 saal rent pe raho, bachat invest karo, toh ₹81_lakh zyada wealth!"),
  ("Emergency_Fund: पहले साढ़े_सात महीने का cushion. Life_Insurance_Need: एक_पॉइंट_आठ_करोड़ का term cover.", "Emergency_Fund: pehle 7.5 mahine ka cushion. Life_Insurance_Need: ₹1.8_crore ka term cover.")],
 [("रोहन ने flat नहीं, सही decision लिया.", "Rohan ne flat nahi, sahi decision liya."),
  ("आप भी try करो, बिल्कुल free: मिंट_विद_सिड_डॉट_कॉम!", "Aap bhi try karo, bilkul free: mintwithsid.com!")],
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
