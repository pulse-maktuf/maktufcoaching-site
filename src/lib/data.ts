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
];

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
    image: "/images/plan-aerial.svg",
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
    image: "/images/plan-masterclass.svg",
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
    image: "/images/plan-mechanic.svg",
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
      "Give you full insights of what you need to learn to become a better player mechanically.",
    bookingUrl: "https://tidycal.com/maktuuf/become-a-freestyler",
    image: "/images/plan-freestyler.svg",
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
      "I've coached players like Flakes, Aris, AirNinja, Musty and many more. We will go all the way up to pro-level if needed.",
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

export const about = {
  eyebrow: "Pro Freestyler for Pulse Clan",
  heading: "Who is Coach Maktuf?",
  bioParagraphs: [
    "I have 1,000+ hours in RL freestyle coaching experience and 10,000+ hours in the game. I'm a professional freestyler for the Pulse Clan. You may or may not have seen me play before. I have played in a couple of very big solo freestyle tournaments, I have a YouTube channel and I occasionally make appearances in other YouTuber videos.",
    "But, that is not important. I am here to teach you as much as I possibly can about the world of Rocket League mechanics and how to improve in it. It takes a lot of time and patience to become a great player, but it is also true that with good and smart training the amount of practice you need to master all mechanics shrinks immensely.",
  ],
  journeyEyebrow: "The Journey",
  journeyHeading: "Precision Built on Experience",
  journeyBody:
    "Just take a look at what people have to say in the comments. Now imagine what personalized 1-on-1 coaching might do to your mechanics.",
  beliefHeading: "My Core Belief",
  beliefs: [
    "Mastery isn't the absence of mistakes; it's comfort in navigating them.",
    "Mastery requires simplicity, so anyone can achieve it.",
    "Control comes from preparation, not reaction.",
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
    question: "Do I need to be a certain rank to get coached?",
    answer:
      "No — coaching is tailored to wherever you're at. We'll spend the first few minutes figuring out your exact weaknesses, whatever your rank.",
  },
  {
    question: "What do I need for a session?",
    answer:
      "Rocket League running on PC, a working mic, and a way to share your screen on Discord. Replays or clips of recent games help but aren't required.",
  },
  {
    question: "How do I book or reschedule?",
    answer:
      "Pick a package above and book through the calendar — you'll get a confirmation with reschedule/cancel options there automatically.",
  },
  {
    question: "What happens after the session ends?",
    answer:
      "You get a custom practice routine and ongoing feedback through Discord as you work on it, not just a one-off call.",
  },
];
