export const ONBOARDING_SCHEMA = {
  basic: {
    required: ["name", "whatsappNumber", "googleReviewUrl"],
    optional: [],
  },
  pro: {
    required: ["name", "ownerName", "whatsappNumber", "googleReviewUrl"],
    optional: [],
  },
  business: {
    required: [
      "name",
      "ownerName",
      "whatsappNumber",
      "googleReviewUrl",
      "category",
    ],
    optional: [],
  },
};
