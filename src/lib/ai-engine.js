// Lightweight on-device AI analysis: sentiment, topic mining, trend detection
// and a natural-language weekly digest with prioritised recommendations.

const POSITIVE_WORDS = /(amazing|great|excellent|love|loved|best|wonderful|superb|fantastic|perfect|friendly|clean|quick|recommend|brilliant|heavenly|glowing|thrilled|worth)/gi;
const NEGATIVE_WORDS = /(bad|poor|slow|dirty|rude|worst|disappointed|frustrat|delay|wait|unclean|expensive|issue|problem|fell short|not as expected)/gi;

const TOPIC_MAP = [
  { key: "Service", match: /(service|staff|team|behaviour|behavior|stylist|friendly|rude)/i, positive: /(friendly|great|excellent|helpful)/i },
  { key: "Quality", match: /(quality|result|finish|product|treatment|amazing)/i, positive: /(amazing|great|superb|brilliant)/i },
  { key: "Cleanliness", match: /(clean|hygiene|ambience|space|unclean|dirty)/i, positive: /(clean|hygien|lovely)/i },
  { key: "Speed", match: /(quick|fast|wait|slow|delay|time|punctual)/i, positive: /(quick|fast|punctual)/i },
  { key: "Pricing", match: /(price|pricing|cost|expensive|worth|value|affordable)/i, positive: /(worth|value|affordable|honest)/i },
];

/** Sentiment score in [-1, 1] blended from rating + language. */
export function analyzeSentiment(text = "", rating = 0) {
  const pos = (text.match(POSITIVE_WORDS) || []).length;
  const neg = (text.match(NEGATIVE_WORDS) || []).length;
  const textScore = pos + neg === 0 ? 0 : (pos - neg) / (pos + neg);
  const ratingScore = rating ? (rating - 3) / 2 : 0;
  const score = text ? ratingScore * 0.65 + textScore * 0.35 : ratingScore;
  return {
    score: Math.max(-1, Math.min(1, score)),
    label: score > 0.25 ? "positive" : score < -0.2 ? "negative" : "neutral",
  };
}

/** Which business areas each review touches, and whether praised or criticised. */
export function extractTopics(text = "", rating = 0) {
  if (!text) return [];
  return TOPIC_MAP.filter((t) => t.match.test(text)).map((t) => ({
    topic: t.key,
    sentiment: rating >= 4 || t.positive.test(text) ? "praise" : "concern",
  }));
}

const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };

/**
 * Build the full AI report from raw review signals + shielded feedback.
 */
export function buildDigest({ signals = [], feedback = [], shopName = "your business", keywords = [] }) {
  const reviews = signals.filter((s) => s.status !== "event" && s.rating > 0);
  const now = Date.now();
  const WEEK = 7 * 86400000;

  const thisWeek = reviews.filter((r) => now - new Date(r.createdAt).getTime() <= WEEK);
  const lastWeek = reviews.filter((r) => {
    const age = now - new Date(r.createdAt).getTime();
    return age > WEEK && age <= WEEK * 2;
  });

  const avg = (arr) => (arr.length ? arr.reduce((s, r) => s + r.rating, 0) / arr.length : 0);
  const avgNow = avg(thisWeek);
  const avgPrev = avg(lastWeek);
  const ratingDelta = avgPrev ? avgNow - avgPrev : 0;
  const volumeDelta = lastWeek.length ? ((thisWeek.length - lastWeek.length) / lastWeek.length) * 100 : (thisWeek.length ? 100 : 0);

  // Rating distribution
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  // Sentiment split
  let positive = 0, neutral = 0, negative = 0;
  reviews.forEach((r) => {
    const { label } = analyzeSentiment(r.content || "", r.rating);
    if (label === "positive") positive++;
    else if (label === "negative") negative++;
    else neutral++;
  });
  const total = reviews.length || 1;
  const sentiment = {
    positive, neutral, negative,
    positivePct: Math.round((positive / total) * 100),
    neutralPct: Math.round((neutral / total) * 100),
    negativePct: Math.round((negative / total) * 100),
  };

  // Topic mining across reviews + private complaints
  const topicTally = {};
  const bump = (topic, kind) => {
    topicTally[topic] = topicTally[topic] || { topic, praise: 0, concern: 0 };
    topicTally[topic][kind]++;
  };
  reviews.forEach((r) => {
    extractTopics(r.content || "", r.rating).forEach((t) => bump(t.topic, t.sentiment));
    (r.chips || []).forEach((chip) => {
      const hit = TOPIC_MAP.find((t) => t.match.test(chip));
      if (hit) bump(hit.key, r.rating >= 4 ? "praise" : "concern");
    });
  });
  feedback.forEach((f) => {
    extractTopics(f.feedback || "", f.rating).forEach((t) => bump(t.topic, "concern"));
  });
  const topics = Object.values(topicTally)
    .map((t) => ({ ...t, total: t.praise + t.concern }))
    .sort((a, b) => b.total - a.total);

  const strength = topics.filter((t) => t.praise > t.concern)[0] || null;
  const weakness = topics.filter((t) => t.concern > 0).sort((a, b) => b.concern - a.concern)[0] || null;

  // 14-day trend series for the sparkline
  const trend = [];
  for (let i = 13; i >= 0; i--) {
    const day = startOfDay(now - i * 86400000);
    const next = new Date(day.getTime() + 86400000);
    const dayReviews = reviews.filter((r) => {
      const t = new Date(r.createdAt);
      return t >= day && t < next;
    });
    trend.push({
      date: day.toISOString().slice(5, 10),
      count: dayReviews.length,
      avg: dayReviews.length ? avg(dayReviews) : null,
    });
  }

  // Response coverage
  const answerable = reviews.filter((r) => r.status === "pending" || r.status === "replied");
  const replied = reviews.filter((r) => r.status === "replied").length;
  const responseRate = answerable.length ? Math.round((replied / answerable.length) * 100) : 100;
  const unresolved = feedback.filter((f) => !f.resolved).length;

  // ── Narrative ──────────────────────────────────────────────────────────
  const headline =
    ratingDelta > 0.15 ? `${shopName} is trending up 📈`
    : ratingDelta < -0.15 ? `${shopName} needs attention this week`
    : thisWeek.length > 0 ? `${shopName} is holding steady`
    : `A quiet week for ${shopName}`;

  const parts = [];
  if (thisWeek.length) {
    parts.push(`You collected **${thisWeek.length} review${thisWeek.length === 1 ? "" : "s"}** this week averaging **${avgNow.toFixed(1)}★**${
      lastWeek.length ? ` (${ratingDelta >= 0 ? "up" : "down"} ${Math.abs(ratingDelta).toFixed(1)} vs last week)` : ""
    }.`);
  } else {
    parts.push(`No new reviews landed this week — worth putting the QR standee somewhere more visible.`);
  }
  if (strength) parts.push(`Customers keep praising **${strength.topic.toLowerCase()}** — that's your strongest asset right now.`);
  if (weakness && weakness.concern >= 1) parts.push(`**${weakness.topic}** came up in ${weakness.concern} piece${weakness.concern === 1 ? "" : "s"} of critical feedback.`);
  if (sentiment.positivePct >= 70) parts.push(`Overall sentiment is **${sentiment.positivePct}% positive** — excellent territory.`);

  // ── Recommendations ───────────────────────────────────────────────────
  const recommendations = [];
  if (unresolved > 0) {
    recommendations.push({
      priority: "high",
      title: `Resolve ${unresolved} private complaint${unresolved === 1 ? "" : "s"}`,
      detail: "Unresolved shielded feedback is your highest churn risk. A quick WhatsApp reply usually recovers the customer.",
    });
  }
  if (responseRate < 100) {
    recommendations.push({
      priority: "high",
      title: `Reply to your remaining reviews`,
      detail: `Your response rate is ${responseRate}%. Businesses replying to every review rank measurably higher on Google Maps.`,
    });
  }
  if (weakness && weakness.concern >= 1) {
    recommendations.push({
      priority: "medium",
      title: `Fix the ${weakness.topic.toLowerCase()} gap`,
      detail: `${weakness.topic} is your most-mentioned concern. Address it and your average rating should follow.`,
    });
  }
  if (strength && keywords.length) {
    recommendations.push({
      priority: "medium",
      title: `Lead with "${strength.topic.toLowerCase()}" in your marketing`,
      detail: `Pair it with your keyword "${keywords[0]}" in replies and posts to reinforce what people already love.`,
    });
  }
  if (volumeDelta < 0 && lastWeek.length) {
    recommendations.push({
      priority: "medium",
      title: "Review volume is slipping",
      detail: `Down ${Math.abs(Math.round(volumeDelta))}% vs last week. Turn on Smart Reminders or send a WhatsApp request wave.`,
    });
  }
  if (!recommendations.length) {
    recommendations.push({
      priority: "low",
      title: "You're all caught up 🎉",
      detail: "Every review is answered and nothing is pending. Keep the standees visible and let autopilot run.",
    });
  }

  return {
    headline,
    narrative: parts.join(" "),
    stats: {
      thisWeek: thisWeek.length,
      lastWeek: lastWeek.length,
      avgNow: Number(avgNow.toFixed(1)),
      avgPrev: Number(avgPrev.toFixed(1)),
      ratingDelta: Number(ratingDelta.toFixed(2)),
      volumeDelta: Math.round(volumeDelta),
      responseRate,
      unresolved,
      totalReviews: reviews.length,
    },
    distribution,
    sentiment,
    topics: topics.slice(0, 5),
    trend,
    recommendations: recommendations.slice(0, 4),
    generatedAt: new Date().toISOString(),
  };
}
