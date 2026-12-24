import { business } from "./seo.mjs";

export const guides = {
  "en-IN": {
    title: "TV repair costs in Chennai: repair or replace?",
    summary: "Compare the total repair estimate with the cost of a similar TV delivered and installed. Ask what you would still owe if you decline the repair.",
    price: "What should a TV repair estimate include?",
    columns: ["Cost", "What to ask"],
    rows: [
      ["Visit and diagnosis", "What is the charge for my PIN code? Is it credited towards the repair?"],
      ["Parts", "Which part is affected? Ask for the part number, price and any alternatives."],
      ["Labour", "Does the quote include fitting, testing and any return visit?"],
      ["Transport and taxes", "If the TV needs to leave home, who pays for collection and delivery? Are taxes included?"],
    ],
    decision: "When does replacement make sense?",
    choices: [
      ["Consider repair", "The quote identifies a specific fault, the total is comfortably below a comparable replacement and the TV otherwise meets your needs."],
      ["Compare replacements", "The fault keeps returning, the required part is unavailable or the repair approaches the cost of a similar TV. Include installation and any accessories you would need to replace."],
    ],
    questions: [
      ["How do I get a price for my TV?", "Share the brand, model number, screen size, PIN code and a description of the fault. Request a written total before approving the work."],
      ["What if I hear sound but see no picture?", "Note whether the TV menu is visible and whether all inputs are affected. Report the observations rather than assuming the panel needs replacement."],
      ["How long will a repair take?", "Ask when diagnosis can happen, whether a part needs ordering and when the TV can be returned. Confirm the expected date after diagnosis."],
      ["What warranty should I check?", "Check the manufacturer’s coverage first. Ask whether the repair includes written terms for both parts and labour and how to report a repeat fault."],
    ],
    contact: "Ask AM Service Solution about a visit in Chennai",
    prompt: "Example enquiry: “My TV has sound but no picture. The menu is also blank. My model is ___ and my PIN code is ___. What is the inspection fee if I choose not to proceed?”",
    action: "Send a service enquiry", browse: "More TV repair guides",
  },
  "ta-IN": {
    title: "சென்னையில் டிவி பழுதுபார்க்கும் செலவு: பழுது பார்க்கலாமா, புதிதாக வாங்கலாமா?",
    summary: "பழுதுபார்க்கும் மொத்தச் செலவையும், அதே வசதிகளுள்ள புதிய டிவியை வீட்டுக்குக் கொண்டு வந்து பொருத்தும் செலவையும் ஒப்பிடுங்கள். பழுது பார்க்க வேண்டாம் என்று முடிவு செய்தாலும் எவ்வளவு கட்டணம் செலுத்த வேண்டும் என முன்பே கேளுங்கள்.",
    price: "செலவு மதிப்பீட்டில் என்னென்ன இருக்க வேண்டும்?",
    columns: ["செலவு", "கேட்க வேண்டிய கேள்விகள்"],
    rows: [
      ["வருகையும் பரிசோதனையும்", "என் பகுதிக்கு வருவதற்கான கட்டணம் என்ன? பழுது பார்த்தால் அந்தத் தொகையைக் கழிப்பீர்களா?"],
      ["உதிரிப் பாகங்கள்", "எந்தப் பாகத்தில் பிரச்சினை? அதன் எண், விலை மற்றும் மாற்று வாய்ப்புகளைக் கேளுங்கள்."],
      ["வேலைக் கட்டணம்", "பாகத்தைப் பொருத்துவது, சோதிப்பது, மீண்டும் வருவது ஆகியவற்றுக்கான கட்டணங்கள் இதில் அடங்குமா?"],
      ["போக்குவரத்தும் வரியும்", "டிவியை எடுத்துச் சென்று திரும்பக் கொண்டு வர வேண்டியிருந்தால் யார் செலுத்துவது? வரி சேர்க்கப்பட்டுள்ளதா?"],
    ],
    decision: "எப்போது புதிய டிவியை வாங்கலாம்?",
    choices: [
      ["பழுது பார்க்கலாம்", "கோளாறைக் கண்டறிந்து, செலவு புதிய டிவியின் விலையை விடக் கணிசமாகக் குறைவாக இருந்து, தற்போதைய டிவி உங்கள் தேவைக்குப் போதுமானதாக இருந்தால் பழுது பார்ப்பதைப் பரிசீலிக்கலாம்."],
      ["புதிய டிவியின் விலையை ஒப்பிடுங்கள்", "அதே கோளாறு அடிக்கடி ஏற்பட்டாலோ, உதிரிப் பாகம் கிடைக்காவிட்டாலோ, செலவு புதிய டிவியின் விலைக்கு அருகில் இருந்தாலோ மாற்று வழிகளை ஒப்பிடுங்கள். பொருத்தும் செலவையும் தேவையான துணைக்கருவிகளின் விலையையும் சேர்த்துக் கணக்கிடுங்கள்."],
    ],
    questions: [
      ["என் டிவிக்கு எவ்வளவு செலவாகும் என்று எப்படித் தெரிந்துகொள்வது?", "பிராண்ட், மாடல் எண், திரை அளவு, அஞ்சல் குறியீடு, கோளாறு ஆகியவற்றைத் தெரிவியுங்கள். ஒப்புதல் அளிக்கும் முன் மொத்தச் செலவை எழுத்தில் கேளுங்கள்."],
      ["ஒலி வருகிறது, படம் தெரியவில்லை என்றால் என்ன செய்வது?", "டிவியின் மெனு தெரிகிறதா, எல்லா உள்ளீடுகளிலும் இதே பிரச்சினை இருக்கிறதா என்று கவனித்துச் சொல்லுங்கள். திரையை மாற்ற வேண்டும் என்று முன்கூட்டியே முடிவு செய்ய வேண்டாம்."],
      ["பழுது பார்க்க எவ்வளவு நேரமாகும்?", "எப்போது பரிசோதிக்க முடியும், உதிரிப் பாகம் வரவழைக்க வேண்டுமா, டிவி எப்போது திரும்பக் கிடைக்கும் என்று கேளுங்கள். பரிசோதனைக்குப் பிறகு தேதியை உறுதி செய்யுங்கள்."],
      ["எந்த உத்தரவாதத்தைச் சரிபார்க்க வேண்டும்?", "முதலில் தயாரிப்பாளரின் உத்தரவாதத்தைப் பாருங்கள். பாகங்களுக்கும் வேலைக்கும் எழுத்துப்பூர்வமான உத்தரவாதம் உண்டா, மீண்டும் கோளாறு ஏற்பட்டால் யாரிடம் தெரிவிக்க வேண்டும் என்று கேளுங்கள்."],
    ],
    contact: "சென்னையில் சேவை குறித்து AM Service Solution நிறுவனத்தைத் தொடர்புகொள்ளுங்கள்",
    prompt: "உதாரணம்: “என் டிவியில் ஒலி வருகிறது, ஆனால் படம் தெரியவில்லை. மெனுவும் தெரியவில்லை. மாடல் எண் ___, அஞ்சல் குறியீடு ___. பழுது பார்க்க வேண்டாம் என்றால் பரிசோதனைக் கட்டணம் எவ்வளவு?”",
    action: "சேவை குறித்து விசாரிக்க", browse: "மேலும் டிவி வழிகாட்டிகள்",
  },
};

export const contact = { phone: business.telephone, email: business.email };
