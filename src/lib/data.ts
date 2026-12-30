// All copy and content for the site lives here, separate from layout/markup,
// so updating prices, testimonials, FAQ, etc. never means touching component code.

export const siteConfig = {
  name: "MaktufCoaching",
  domain: "MAKTUFCOACHING.com",
  tagline: "Systematic mechanical mastery and 1-on-1 Rocket League coaching.",
  eyebrow: "THE #1 MECHANICS COACH",
  footerTagline: "DELIBERATE MECHANICAL PRACTICE",
  copyright: "© 2026 Maktuf — Pulse Clan pro freestyler with 10,000+ hours in RL.",
  discordUrl: "https://discord.gg/tvHZNXefdY",
  /** Direct link to Maktuf's personal Discord profile, for "Send Me a Direct Message". */
  discordProfileUrl: "https://discord.com/users/472515512786616320",
  socials: {
    discord: "https://discord.gg/tvHZNXefdY",
    youtube: "https://www.youtube.com/@Maktuf",
    x: "https://x.com/Pulse_Maktuf",
    instagram: "https://www.instagram.com/maktuf5",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Coaching", href: "/coaching" },
  { label: "About Coach Maktuf", href: "/about-coach-maktuf" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Plugin", href: "/plugin" },
];

/**
 * DRAFT — local testing only (see .gitignore note on /public/downloads).
 * Content for the free BakkesMod plugins mini landing page at /plugin.
 */
export const pluginPromo = {
  /**
   * Flip to false once the real installer (with shot packs) is ready and
   * the download link works — that restores the Download/Install-steps/
   * bug-report sections without touching anything else.
   */
  comingSoon: true,
  eyebrow: "FREE FOR PC",
  heading: "Free Training Plugins",
  emoji: "🚗🔥",
  description:
    "Freeze and rewind any Freeplay moment, rebuild it, and save it as a shot — plus a clean controller/KBM input overlay. Free, for PC, via BakkesMod.",
  features: [
    {
      title: "Freeplay Checkpoint",
      description:
        "Freeze any moment in Freeplay, rewind it, tweak the setup, and save it as a reusable shot you can drill again and again.",
    },
    {
      title: "Controller/KBM Input Overlay",
      description:
        "A clean on-screen overlay of your inputs — works whether you play on controller or keyboard and mouse.",
    },
  ],
  steps: [
    {
      number: "1",
      title: "Get BakkesMod",
      description:
        "Install BakkesMod if you don't have it yet, and start Rocket League once with it open.",
    },
    {
      number: "2",
      title: "Run the installer",
      description: "Close Rocket League, run the installer, and click Install.",
    },
    {
      number: "3",
      title: "Open the plugin menu",
      description:
        "Open BakkesMod, start the game, head into Freeplay, and press F2 for the plugin menu.",
    },
  ],
  downloadUrl: "/downloads/maktuf-plugins-setup.exe",
  bakkesmodUrl: "https://www.bakkesmod.com",
  fileNote: "PC only · Requires BakkesMod · ~2.8MB",
  partOfCoaching: {
    eyebrow: "PART OF COACHING",
    heading: "I Use This With My Students, Too",
    body: "This isn't just something I use for my own training and YouTube videos — I use these same plugins with virtually every student I coach. When you book a session, you also unlock the full potential of this plugin with my guidance, knowledge, and the shot lists I'd have at your disposal.",
    ctaLabel: "Book a Coaching Session",
    ctaHref: "/coaching#coaching-sessions",
  },
};

export type PricingPlan = {
  slug: string;
  emoji: string;
  title: string;
  duration: string;
  price: string;
  rating: number;
  reviews: string;
  description: string;
  bookingUrl: string;
  image: string;
  /**
   * Set to false for a plan that's really several TidyCal sessions bundled
   * together (like the Masterclass) — live sync would otherwise overwrite
   * "4 sessions" with a single session's length. Price still syncs either way.
   */
  syncDuration?: boolean;
};

/** TidyCal's embeddable widget wants "username/slug", not the full URL. */
export function tidyCalPath(bookingUrl: string) {
  return bookingUrl.replace(/^https?:\/\/tidycal\.com\//, "");
}

export const pricingPlans: PricingPlan[] = [
  {
    slug: "car-control",
    emoji: "🚗🔥",
    title: "Improve your aerial control!",
    duration: "80min",
    price: "US $45",
    rating: 5.0,
    reviews: "70+",
    description:
      "You will learn how to improve your aerial and ball control the correct way 😉",
    bookingUrl: "https://tidycal.com/maktuuf/improve-your-car-control",
    image: "/images/plan-aerial.webp",
  },
  {
    slug: "freestyle-masterclass",
    emoji: "💪",
    title: "Freestyle Masterclass",
    duration: "4 sessions",
    price: "US $140",
    rating: 5.0,
    reviews: "20+",
    description: "4 sessions. A lot of homework and work to do.",
    bookingUrl: "https://tidycal.com/maktuuf/freestylemasterclass",
    image: "/images/plan-masterclass.webp",
    syncDuration: false,
  },
  {
    slug: "become-a-freestyler",
    emoji: "🔓",
    title: "Learn a freestyle mechanic!",
    duration: "30min",
    price: "US $25",
    rating: 5.0,
    reviews: "100+",
    description: "This is a very quick and simple lesson as the name suggests.",
    bookingUrl: "https://tidycal.com/maktuuf/learn-a-mechanic",
    image: "/images/plan-mechanic.webp",
  },
  {
    slug: "learn-a-mechanic",
    emoji: "",
    title: "Become a \"freestyler\"!",
    duration: "80min",
    price: "US $45",
    rating: 5.0,
    reviews: "180+",
    description:
      "Give you full insights on what you need to become a better player mechanically.",
    bookingUrl: "https://tidycal.com/maktuuf/become-a-freestyler",
    image: "/images/plan-freestyler.webp",
  },
];

export const stats = [
  { icon: "activity", value: "10,000+", label: "In-Game Hours" },
  { icon: "users", value: "1,000+", label: "Coaching Hours" },
  { icon: "award", value: "Pro Freestyle", label: "Pulse Clan Lineage" },
];

export const pillars = [
  {
    icon: "target",
    title: "Precision Mechanics",
    description:
      "Refine every touch, aerial, and flick for consistent execution in any scenario.",
  },
  {
    icon: "zap",
    title: "Pro-Level Car Control",
    description:
      "I've coached players like **Flakes, Aris, AirNinja, Musty** and many more. We will go all the way up to pro-level if needed.",
  },
  {
    icon: "aperture",
    title: "Advanced Mechanics",
    description:
      "Simplify complex mechanics and ground plays into repeatable, high-percentage moves.",
  },
  {
    icon: "film",
    title: "In-Depth Breakdown",
    description:
      "Frame-by-frame audit to isolate mechanical flaws and optimize decision-making under pressure.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Gameplay Analysis",
    description:
      "I review your gameplay in the first session and pinpoint all your weaknesses and areas of improvement.",
  },
  {
    number: "02",
    title: "Instant Feedback and Training Setup",
    description:
      "I'll let you know in the very first session what you need to improve and how. I have all the tools imaginable to help you improve in whatever way I see fit.",
  },
  {
    number: "03",
    title: "Custom Routine",
    description:
      "Execute your plan with 1-on-1 guidance, live feedback, and real-time adjustments. I'll be helping you even after the session is over through Discord messages.",
  },
];

export const testimonials = [
  {
    author: "Onko",
    rating: 5,
    quote:
      "In general I didn't know what to expect, with 8k hours in this game I figured the best advice I'd get today would just be to keep practicing and that I'd slowly get better. But instead Maktuf gave me really good insights that I had not heard before that really elevated my understanding not just of complex mechanics, but also how to actually practice them. I can't wait to continue practicing the things he showed me. 10/10 would recommend. Insanely cheap for the value you are getting.",
  },
  {
    author: "johncrimmins",
    rating: 5,
    quote:
      "Maktuf is a legit genius in the way he can break down complex mechanics and movements into efficient, simple training exercises. Hands down best person to learn or better understand mechs at the most technical level. Also it doesn't hurt that Maktuf is cool af + super responsive.",
  },
  {
    author: "gato",
    rating: 5,
    quote:
      "Amazing interactions and insights were given and an absolute deep dive into aerial control and mechanics were delivered in a nice and understanding way. Truly an outstanding coach and a great opportunity to learn some basic and high level principles from this game. I highly recommend!",
  },
  {
    author: "spaghetti",
    rating: 5,
    quote:
      "He absolutely went above and beyond, I felt like all he wanted was for me to learn and improve. Showed a genuine interest and explained everything very well, I hope to be coached by him again in the future.",
  },
  {
    author: "Antoinecorndawg1",
    rating: 5,
    quote:
      "This was an amazing session. Helped me to truly figure out why I felt I was plateauing in the game. After just the simple (but difficult) trainings he left me with, I've climbed almost 2 full ranks from just the improved car control alone. This is over the course of 2 days. I can't wait to see what happens to my play in a few months. I can't recommend this training enough, and I will be coming back for a second round to see where I can make even more progress towards becoming a freestyler. Thanks, Maktuf!",
  },
  {
    author: "Narrow",
    rating: 5,
    quote:
      "Amazing coach, made me realize some mistakes and helped me improve them. Extremely chill as well.",
  },
  {
    author: "Pulse wanna be 🤞",
    rating: 5,
    quote:
      "Very good coach, guided me step by step and told me best things to learn. If you looking to get better at mechanics, he's the guy. 100% recommend.",
  },
  {
    author: "AirNinja",
    rating: 5,
    quote:
      "Very great training sessions, learnt a lot about freestyling especially with using precise amounts of airoll to get my car flat when doing maktufs and jakzes. My ceiling plays and freestyling has improved miles since.",
  },
  {
    author: "lyeio",
    rating: 5,
    quote:
      "Awesome guy, great demonstration and explanation of different mechanics and ways to think about movement in the game. I've played since 2016, and never thought about the inputs of this game the way he explained them. Will be booking more sessions, and would definitely recommend for anyone looking to understand the game at a higher level.",
  },
  {
    author: "zakaria ziad",
    rating: 5,
    quote:
      "Amazing freestyle with so much experience and knowledge. A great personality and very nice to deal with!",
  },
];

export const coachingSteps = [
  {
    number: "01",
    title: "Gameplay Analysis",
    description:
      "I dissect your gameplay frame-by-frame, identifying absolutely all mechanical flaws and/or tactical errors with great precision. It doesn't matter what rank you are — I make sure we focus on the important weaknesses you need to tackle to improve immensely.",
  },
  {
    number: "02",
    title: "Instant Feedback",
    description:
      "I get a pretty good sense of where you're at mechanically in the first 10–20 minutes of our first session. I can give you instant feedback as to what your weaknesses are, what you must improve to reach your objectives, and all the different roads we can take to achieve them.",
  },
  {
    number: "03",
    title: "Personalized Training Plan",
    description:
      "We get to work! I have all the tools imaginable at your disposal to help you achieve ANY level of control. I'll be working alongside you at all times, even after our session is over.",
  },
];

// Wrap a word/phrase in **double asterisks** to render it bold (see <Bold /> in about page).
export const about = {
  eyebrow: "Pro Freestyler for Pulse Clan",
  heading: "Who is Coach Maktuf?",
  heroImage: "/images/about-hero-bg.webp",
  bioParagraphs: [
    "I have **1,000+ hours in RL freestyle coaching** experience and **10,000+ hours in the game**. I'm a **professional freestyler for the Pulse Clan**. You may or may not have seen me play before. I have played in a couple of very big solo freestyle tournaments, I have a YouTube channel and I occasionally make appearances in other YouTuber videos.",
    "But, that is not important, **I am here to teach you as much as I possibly can** about the world of Rocket League mechanics and how to improve in it. It takes a lot of time and patience to become a great player, but it is also true that with good and smart training the amount of practice you need to master all mechanics shrinks immensely.",
  ],
  journeyEyebrow: "The Journey",
  journeyHeading: "Precision Built on Experience",
  journeyBody:
    "Just take a look at what people have to say in the comments. Now imagine what personalized 1-on-1 coaching might do to your mechanics.",
  journeyVideoId: "j7VAMx2dHZk",
  beliefHeading: "My Core Belief",
  beliefHeadlines: [
    "Mastery isn't the **absence of mistakes**; it's **comfort in navigating them**.",
    "Mastery requires **simplicity**, so **anyone** can achieve it.",
  ],
  beliefNotes: [
    "Control comes from preparation, not reaction.",
    "Control isn't the absence of mistakes; it's being comfortable navigating them.",
    "Simplicity reduces the number of decisions you need to make.",
    "Rehearsed responses turn uncertainty into automatic execution.",
    "The goal isn't to prepare for everything, but for what matters most.",
  ],
  closingHeading: "Ready to elevate your game?",
  closingBody:
    "Start your personalized, high-precision training routine today and unlock your full potential in the arena.",
};

export const faqs = [
  {
    question: "What can we work on?",
    answer:
      "We can work on mechanics, car control, consistency, freestyle, replay analysis, or anything specific you want to improve. Each session is adapted to your current skill level and goals.",
  },
  {
    question: "Do I need to be a high-ranked player?",
    answer:
      "Absolutely NOT. Coaching can be useful at any level. Whether you're learning the fundamentals or trying to improve advanced mechanics, we'll focus on what will help you progress. I've worked with players ranging from 8 to 50 years old.",
  },
  {
    question: "What happens during a coaching session?",
    answer:
      "We go into a Discord call. We'll first identify what you're struggling with and what you want to improve. From there, we'll break down the mechanics or concepts involved and work through personalized exercises and training methods together.",
  },
  {
    question: "Do I need to prepare anything before the session?",
    answer:
      "Not necessarily. Just have Rocket League and Discord ready. If there's something specific you want to work on, it helps to let me know beforehand so we can make the most of the session.",
  },
  {
    question: "Do I need Discord?",
    answer:
      "Yes. Discord is used for communication during the coaching session. You'll provide your Discord username when booking.",
  },
  {
    question: "Can I get replay analysis?",
    answer:
      "Yes. Replay analysis can be part of a session when it's relevant to your goals. We can use your replays to identify specific problems with your mechanics, movement, mechanical decision-making, or consistency.",
  },
  {
    question: "Do you teach freestyle mechanics?",
    answer:
      "Absolutely. Freestyle mechanics are one of my main areas of expertise, including aerial control, air roll, car control, and advanced mechanics.",
  },
  {
    question: "How do I book a session?",
    answer:
      "Choose the coaching option you'd like, select an available time, enter your Discord information, and complete the payment. You'll receive your booking details once the session is confirmed.",
  },
  {
    question: "Can I reschedule my session?",
    answer:
      "Yes. If something comes up, you can reschedule your session through the booking system or just by letting me know directly. Please do so as early as possible.",
  },
  {
    question: "What if I need to cancel?",
    answer:
      "You can cancel your booking according to the cancellation policy shown when booking. If you know you can't make it, please cancel as early as possible.",
  },
];
