// Deterministic AI-style reply engine used when an external LLM is unavailable.
// It respects language, personalization, rating, chips, review text and SEO terms.

const TOPICS = [
  { match: /(service|staff|team|treatment|stylist|doctor|chef)/i, phrase: "our team" },
  { match: /(quality|product|oil|result|finish|food|taste)/i, phrase: "our quality" },
  { match: /(price|value|cost|worth|affordable|cheap)/i, phrase: "our honest pricing" },
  { match: /(clean|hygiene|ambience|atmosphere|interior|space)/i, phrase: "our space" },
  { match: /(fast|quick|time|punctual|delay|wait)/i, phrase: "our quick service" },
];

function pick(arr, seed) {
  return arr[seed % arr.length];
}

function hash(str) {
  let h = 0;
  const s = String(str || "");
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function cleanChips(chips = []) {
  return chips.map((c) => String(c).trim().toLowerCase()).filter(Boolean).slice(0, 2);
}

function englishReply({ shopName, seoPhrase, rating, content, reviewerName, chips, personalize, seed }) {
  const clean = cleanChips(chips);
  const chipsBit = clean.length === 1 ? `the ${clean[0]}` : clean.length > 1 ? `the ${clean[0]} and the ${clean[1]}` : null;
  const topic = TOPICS.find((t) => t.match.test(content || ""));
  const positiveBit = chipsBit ? ` So glad you loved ${chipsBit}!` : topic ? ` Glad you noticed ${topic.phrase}!` : "";
  const firstName = personalize && reviewerName && reviewerName !== "Guest Customer" ? reviewerName.split(" ")[0] : null;
  const opening = firstName ? `${firstName}, t` : "T";

  if (rating >= 5) {
    return pick([
      `${opening}hank you for the 5 stars! We love being your go-to ${seoPhrase}.${positiveBit} See you again at ${shopName} soon!`,
      `Wow, thank you${firstName ? `, ${firstName}` : ""}! Reviews like this keep us going as the ${seoPhrase}.${positiveBit} The whole ${shopName} team can't wait to welcome you back!`,
      `${opening}hanks for the perfect rating! We work hard to be the ${seoPhrase} and your words mean the world.${positiveBit}`,
    ], seed);
  }

  if (rating === 4) {
    return pick([
      `${opening}hanks for the kind review! We're always improving to be the ultimate ${seoPhrase} for you — hope to earn that 5th star next visit!${positiveBit}`,
      `Thank you${firstName ? `, ${firstName}` : ""}! We're thrilled you enjoyed ${shopName}. We're polishing every detail to be your favourite ${seoPhrase}.${positiveBit}`,
    ], seed);
  }

  const issue = chipsBit ? ` We hear you on ${chipsBit}.` : "";
  return pick([
    `Thank you for the honest feedback — we're truly sorry we fell short.${issue} Please message us or speak to the manager so we can make this right.`,
    `We're sorry your experience wasn't up to the mark.${issue} Your feedback has reached management and we'd value a chance to fix this privately.`,
  ], seed);
}

function localizedReply({ language, shopName, seoPhrase, rating, reviewerName, chips, personalize }) {
  const name = personalize && reviewerName && reviewerName !== "Guest Customer" ? reviewerName.split(" ")[0] : null;
  const clean = cleanChips(chips);
  const details = clean.length ? clean.join(" आणि ") : "तुमचा अनुभव";

  if (language === "Marathi") {
    if (rating >= 4) return `${name ? `${name}, ` : ""}मनापासून धन्यवाद! ${shopName} ला ${rating} स्टार दिल्याबद्दल आम्ही खूप आनंदी आहोत. ${details} तुम्हाला आवडले हे ऐकून छान वाटले. ${seoPhrase} म्हणून पुन्हा तुमचे स्वागत करण्यास उत्सुक आहोत!`;
    return `तुमच्या प्रामाणिक अभिप्रायाबद्दल धन्यवाद. तुमचा अनुभव अपेक्षेप्रमाणे झाला नाही याबद्दल आम्हाला खेद आहे. कृपया व्यवस्थापनाशी संपर्क साधा; आम्ही ही समस्या नक्की सोडवू.`;
  }

  if (language === "Hindi") {
    if (rating >= 4) return `${name ? `${name}, ` : ""}बहुत-बहुत धन्यवाद! ${shopName} को ${rating} स्टार देने के लिए हम आपके आभारी हैं। ${clean.length ? clean.join(" और ") : "आपका अनुभव"} पसंद आया, यह जानकर खुशी हुई। ${seoPhrase} के रूप में फिर से आपका स्वागत करने का इंतज़ार रहेगा!`;
    return `ईमानदार प्रतिक्रिया के लिए धन्यवाद। हमें खेद है कि आपका अनुभव उम्मीद के अनुसार नहीं रहा। कृपया मैनेजमेंट से संपर्क करें—हम इसे सही करना चाहते हैं।`;
  }

  if (language === "Hinglish") {
    if (rating >= 4) return `${name ? `${name}, ` : ""}bahut bahut thank you! ${shopName} ko ${rating} stars dene ke liye hum grateful hain. ${clean.length ? clean.join(" aur ") : "Aapka experience"} pasand aaya, yeh sunkar bahut khushi hui. Your trusted ${seoPhrase} will see you again soon!`;
    return `Honest feedback ke liye thank you. Humein afsos hai ki aapka experience expectation ke according nahi tha. Please management ko message karein—hum ise right karna chahte hain.`;
  }

  return null;
}

export function generateAiReply({
  shopName = "our business",
  seoPhrase = "local business",
  rating = 5,
  content = "",
  reviewerName = "",
  chips = [],
  language = "English",
  personalize = true,
}) {
  const seed = hash(content + reviewerName + rating + chips.join(",") + language);
  return localizedReply({ language, shopName, seoPhrase, rating, reviewerName, chips, personalize }) ||
    englishReply({ shopName, seoPhrase, rating, content, reviewerName, chips, personalize, seed });
}
