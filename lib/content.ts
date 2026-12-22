export const SITE_COPY = {
  brandAlt: "Digital Madhu",
  fallbackWordmark: "YOUR LOGO",
  hero: {
    headlineBeforeCustomer: "Posting Daily But Not Getting ",
    customerHighlight: "Customers",
    headlineAfterCustomer: "?",
    subheadingBeforePlan: "Get a Free ",
    planHighlight: "Customized Marketing Plan",
    subheadingAfterPlan: " for Your Business.",
    description: [
      "This is a free consultation for small and medium business owners.",
      "We look at your business and show you what to fix, what to post, and where to put your money.",
      "You get a plan made for your business, not a copy-paste template.",
    ],
    cta: "Book Free Consultation",
    note: "No pressure. Free 1-hour call.",
  },
  benefits: {
    heading: "How You Benefit From This Consultation",
    items: [
      "Know exactly what to post, so you stop guessing every day",
      "See what is stopping your page from turning inquiries into sales",
      "Know where to spend your ad money and where to stop wasting it",
      "Get a customized digital marketing plan in PDF, ready to use",
      "Understand how AI can make your marketing faster and easier",
    ],
  },
  process: {
    heading: "How It Works",
    steps: [
      {
        title: "Book Your Call",
        body: "Fill out the short form below. Tell us about your business.",
      },
      {
        title: "We Look at Your Business",
        body: "We check your page and your situation before the call.",
      },
      {
        title: "Get Your Custom Plan",
        body: "On the 1-hour call, we build your plan with you. You receive it as a PDF. Use it yourself or ask us to do it for you.",
      },
    ],
  },
  form: {
    heading: "Book Your Free Consultation",
    points: [
      "One-to-One Consultation",
      "Customized Strategy for Your Business",
      "Plan delivered in PDF",
    ],
    fields: {
      fullName: {
        label: "Full Name",
        placeholder: "Your full name",
      },
      email: {
        label: "Active Email",
        placeholder: "you@example.com",
      },
      whatsapp: {
        label: "WhatsApp Number",
        placeholder: "+977",
      },
      businessName: {
        label: "Business Name",
        placeholder: "Your business name",
      },
      website: {
        label: "Website or Facebook URL",
        optional: "Optional",
        placeholder: "facebook.com/yourbusiness",
      },
      message: {
        label: "Anything You Want to Say",
        optional: "Optional",
        placeholder: "Tell us your biggest marketing problem right now",
      },
    },
    submit: "Book Free Consultation",
    submitting: "Booking your consultation...",
    notificationSubject: "New Free Marketing Consultation Request",
    trust: "We respect your privacy. No spam.",
    failure:
      "Something went wrong. Please try again. Your information is still here.",
    submissionErrors: {
      configuration:
        "The consultation form is not connected yet. Please try again later.",
      network:
        "We could not connect to the form service. Check your connection and try again.",
      service:
        "Web3Forms could not accept your request. Please try again in a moment.",
    },
    honeypotLabel: "Leave this field empty",
    validation: {
      fullName: "Please enter your full name.",
      emailRequired: "Please enter your active email.",
      emailInvalid: "Please enter a valid email address.",
      whatsappRequired: "Please enter your WhatsApp number.",
      whatsappInvalid: "Enter a valid number with at least 7 digits.",
      businessName: "Please enter your business name.",
      website: "Please enter a valid website or Facebook URL.",
    },
  },
  thankYou: {
    eyebrow: "Thank you",
    headlineBefore: "Your ",
    headlineHighlight: "Consultation Request",
    headlineAfter: " Has Been Received.",
    demoEyebrow: "Demo submission",
    demoHeadlineBefore: "Your ",
    demoHeadlineHighlight: "Demo",
    demoHeadlineAfter: " Form Worked.",
    demoNote:
      "No request was saved because a form backend has not been connected yet.",
    videoHeading: "Watch This Short Video",
    videoDescription:
      "Watch this video to learn what happens next with your consultation request.",
    whatsappPrompt:
      "Ready to confirm your consultation? Connect with me on WhatsApp.",
    whatsappButton: "Connect with Me on WhatsApp",
    whatsappMessage:
      "Hi, I just submitted the form for the Free Digital Marketing Consultation. I'd like to know the next steps.",
    videoTitle: "What happens next with your consultation",
  },
} as const;

export const SEO_COPY = {
  title:
    "Free AI Marketing Consultation | Customized Marketing Plan for Your Business",
  description:
    "Book a free 1-hour one-to-one AI marketing consultation and get a customized digital marketing plan in PDF for your business.",
  thankYouTitle: "Thank You | Free AI Marketing Consultation",
} as const;

// Add only genuine, time-bound urgency here. Leave empty when there is none.
export const URGENCY_COPY = "";

// Add the full Vimeo video URL. Leave empty to hide the player.
export const VIMEO_URL = "https://vimeo.com/76979871";

// Digits only, with country code. Leave empty to hide the WhatsApp button.
export const WHATSAPP_NUMBER = "9779840219556";
