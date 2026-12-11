# mintwithsid.com reel v2 (9:16, ~35 s, 2K): Rohan was about to book an ₹80 lakh flat; the site's ADVANCED calculators stop him, and he changes his plan.
# Numbers come from the site's own formulas (sitereel/calc.js, run against the live site's code on 2026-12-11):
#   Loan Eligibility (salary 80k, expenses 30k, save 20%, 9%, 20 y): bank may sanction ₹44.46 L, comfortable ₹37.79 L (EMI ₹34,000)
#   ₹80 L flat, 20% down, 8.75%, 20 y → EMI ₹56,557 (70.7% of ₹80k)
#   Rent vs Buy (₹80 L, rent ₹25k +5%/y, home +5%/y, invest 10%, 15 y): rent+invest ₹2.20 Cr vs buy ₹1.39 Cr → ₹81 L ahead
#   Emergency Fund (₹30k essentials, 1 dependent, private job, partial health cover): 7.5 months = ₹2.25 L
#   Life Insurance Need (28 → 60, ₹9.6 L/yr, 70%, goals ₹25 L, savings ₹5 L): ₹1.8 Cr extra term cover
# Sid (Algenib) narrates. Devanagari for TTS, roman for captions; "_" glues words.
PARTS = [
 [("रोहन अस्सी_लाख का flat book करने ही वाला था... तभी एक calculator ने उसे रोक लिया!", "Rohan ₹80_lakh ka flat book karne hi wala tha... tabhi ek calculator ne use rok liya!"),
  ("Salary अस्सी_हज़ार, और EMI छप्पन_हज़ार. Salary का सत्तर_परसेंट!", "Salary ₹80,000, aur EMI ₹56,000. Salary ka 70%!")],
 [("Mint_with_Sid_dot_com के Loan_Eligibility ने बोला: bank चवालीस_लाख देगा, पर budget सिर्फ़ अड़तीस_लाख!", "mintwithsid.com ke Loan_Eligibility ne bola: bank ₹44_lakh dega, par budget sirf ₹38_lakh!"),
  ("Rent_vs_Buy: rent पे रहके invest करो, तो पंद्रह साल में इक्यासी_लाख ज़्यादा!", "Rent_vs_Buy: rent pe rehke invest karo, toh 15 saal mein ₹81_lakh zyada!")],
 [("तो रोहन ने plan बदला: पहले emergency fund, फिर एक_पॉइंट_आठ_करोड़ का term cover.", "Toh Rohan ne plan badla: pehle emergency fund, phir ₹1.8_crore ka term cover."),
  ("और हर महीने SIP. घर लेगा, पर अपनी शर्त पे!", "Aur har mahine SIP. Ghar lega, par apni shart pe!"),
  ("बड़ा decision आने वाला है? पहले Mint_with_Sid_dot_com पे check करो. बिल्कुल free!", "Bada decision aane wala hai? Pehle mintwithsid.com pe check karo. Bilkul free!")],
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
