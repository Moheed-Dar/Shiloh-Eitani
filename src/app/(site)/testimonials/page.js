"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import {
  Quote,
  Star,
  ChevronDown,
  ChevronUp,
  MessageSquareQuote,
  UserRound,
  ExternalLink,
} from "lucide-react";

const TEAL = "#019586";
const GREEN = "#00B777";
const MINT = "#B1F1E9";
const DARK = "#072A26";

// Shiloh ke asli client reviews.
// rating (1-5) aur source (review ka link) tabhi dein jab asli/verified hon;
// abhi kisi ke paas nahi hain, isliye stars aur "Read original review" link
// default tore par chhupte rahenge (component inhe optional tareeqe se handle karta hai).
const testimonials = [
  {
    id: 1,
    name: "Erin",
    text: `Being a military spouse, I have 4 moves under my belt. But when it came time to help my mother sell her house, I wasn't as certain. Shiloh Eitani was wonderful, and definitely went above and beyond for us. Compared to the previous realtors we had worked with, Shiloh Eitani definetly stands out, and I will recommend her every time someone is looking for a realtor.`,
  },
  {
    id: 2,
    name: "Glenn",
    text: `Shiloh Eitani was friendly and helpful, and made the home buying process a charm!`,
  },
  {
    id: 3,
    name: "Laurie",
    text: `Shiloh Eitani worked patiently with us as we searched for, and found , a great home in neighborhoods with very few listings, and at a good price as well. Then she turned around and sold our existing home in a couple of days. Great knowledge of all things real estate.`,
  },
  {
    id: 4,
    name: "Josh & Meghan",
    text: `When buying your first home Shiloh Eitani is the realtor best suited for the job. Shiloh Eitani gets to know her clients and is able to pick out homes that will suit you best. She really knows the areas of Northern Virginia well and is flexible with her time in order to book viewings when it suits you best. She is knowledgeable and we were able to understand the process of buying a home with her expertise. You'd be mistaken to not use Shiloh Eitani for your future home buying needs!`,
  },
  {
    id: 5,
    name: "Nicole Schenk",
    text: `I've had the pleasure of working with Shiloh Eitani for a few years, and I am consistently impressed by her dedication to her clients. Shiloh Eitani excels in providing a seamless experience for both sellers and buyers, ensuring that every transaction is smooth and stress-free. She takes the time to listen to her clients' needs and preferences, offering personalized and reliable service that is second to none. Her extensive knowledge of the Northern Virginia real estate market is truly impressive, and it is clear that she is passionate about helping her clients achieve their goals. Shiloh Eitani is a true professional, and I highly recommend her to anyone looking to buy or sell property in the Northern Virginia area.`,
  },
  {
    id: 6,
    name: "Noah",
    text: `Shiloh Eitani helped me buy my first home and I'm so very happy with everything she did for me! She was very helpful and patient despite me being picky and not having clear requirements and set search parameters. She made the whole looking and buying process painless and as comfortable and understandable as possible. Shiloh Eitani is such a friendly and informative resource that I would recommend to anyone wanting to navigate the real estate market. I always looked forward to any house visits that Shiloh Eitani seamlessly set up for me some on same day short notice!`,
  },
  {
    id: 7,
    name: "Dave Graham",
    text: `Simply put Shiloh Eitani is the best. Super patient, knowledgeable and proactive and always reachable for questions, showings, offers etc etc. We are very picky and didn't know if we would find the right place but Shiloh Eitani hung in there for the journey with us! Thanks again Shiloh Eitani for everything you've done.`,
  },
  {
    id: 8,
    name: "Cathy",
    text: `Shiloh Eitani went above and beyond in her work with me. I was selling a property located five hours from my current location, which had its challenges. Shiloh Eitani helped me to manage the logistics of selling a property remotely. She was, at all times, friendly, informative and, above all, knowledgeable and compassionate. I highly recommend her services!`,
  },
  {
    id: 9,
    name: "Kathryn Graham",
    text: `Shiloh Eitani was wonderful. She kept me well informed as to what was happening in the real estate market and then found me the place I wanted to be. I'll never move again! Shiloh Eitani was friendly and patient and helped me decide what I wanted in my new home Kudos Shiloh Eitani!`,
  },
  {
    id: 10,
    name: "Daniel P",
    text: `Shiloh Eitani was amazing since the day I landed in Canada. She treated me like I was her best client since the beginning. Her good humor and patience make the process of finding a home much more enjoyable. I highly recommended her!`,
  },
  {
    id: 11,
    name: "Kirby Chan",
    text: `Shiloh Eitani is an amazing Realtor. She's a senior graduate of our social media program. She has all the social media tools to support buyers in finding off market homes and support sellers in promoting their homes to a wide audience!!!`,
  },
  {
    id: 12,
    name: "Sandip",
    text: `This real estate agent will be there for you when you need guidance and support. She is very prompt and responsive on email and text and will call or meet you in person if that's needed. She is a very good listener and has empathy. She has lots of connections in the trades and financial industry. She really goes the extra mile and has passion for what she does. And we sold my house in a spring 2023 market for well above asking. We had a bidding war and a back up offer all which were managed with the above mentioned qualities. She cares and it shows. You need to connect with her if you are in the market.`,
  },
  {
    id: 13,
    name: "Mark",
    text: `Shiloh Eitani is awesome! Her help was instrumental in me being able to find the right house. Very friendly, knowledgeable and responsive!`,
  },
  {
    id: 14,
    name: "Shane",
    text: `Shiloh Eitani is an incredible realtor! This is the second time she's helped us with a house and I'm sure it won't be the last. She got us a good price at an uncertain time. Can't say enough good things about her!`,
  },
  {
    id: 15,
    name: "Sandip",
    text: `Amazing experience! She was easily able to understand my needs. She is one of the most reliable people I have met! She was my rock during my perfect home search. Also, very knowledgeable for a home in the country. Very accommodating! I always look for an agent that is on the ball so I can get the best deal and Shiloh Eitani definitely exceeded my expectations. Highly, highly recommend!`,
  },
  {
    id: 16,
    name: "Karen",
    text: `Shiloh Eitani was recommended to me by a friend two years ago when I arrived in Northern Virginia from the Niagara region. Shiloh Eitani spent a lot of time with me helping me find a wonderful house to call home. Two years later and a relocation back to Niagara, Shiloh Eitani was there every step of the way assisting me in providing suggestions that would allow me to sell my home quickly and for a favourable price. Shiloh Eitani went over and above her responsibility as a realtor and provided tremendous support during a time that can be very stressful. I feel very lucky to have met her and would highly recommend her services`,
  },
  {
    id: 17,
    name: "Soormee Robin",
    text: `I stumbled across Shiloh Eitani, at the beginning of my house-search, and I now considerate it to be a divine accident. I reached out to ask a question, to which she responded effortlessly, with the ease and lightness which is customary of her style. During our time together, I came to realize that she is a person of high integrity, always taking the extra time to address things things properly and thoroughly. She always made sure that she had done everything possible to accommodate my needs throughout all the various scenarios that we went through together, and she always seemed to have something in her (very ethical) "bag of tricks" to make things work. I can't recommend her service highly enough, she gave me 5-star service all the way! I'm very grateful!!`,
  },
  {
    id: 18,
    name: "Ann",
    text: `Hi, just a note to say thanks for all you have done for us throughout this process. As first time buyers, we had a lot of unanswered questions regarding the purchase of our home. Thank you for providing the answers to many of these and giving us informed advice on the homes that we visited!`,
  },
  {
    id: 19,
    name: "Cheyenne",
    text: `Shiloh Eitani was a pleasure to work with! As first time Canadian homebuyers, she made the process simple and easy. She provided great resources to help us find our ideal home. We look forward to working with her again in the future!`,
  },
  {
    id: 20,
    name: "Sandy",
    text: `Shiloh Eitani helped us to find our perfect home in Carleton Place, in March 2021! She was always so organized for our house tours, with: clipboards, spec sheets, and hand sanitizer! Shiloh Eitani always listened to our feedback, and would use our info to update the listings she would send us! We loved working with Shiloh Eitani, as I'm sure you will!`,
  },
  {
    id: 21,
    name: "Spencer",
    text: `Shiloh Eitani is one of the hardest working and dedicated agents I have dealt with after buying ten houses. Shiloh Eitani guided us through one of the toughest transactions I have done. The result is we live in our dream forever home.`,
  },
  {
    id: 22,
    name: "Ken",
    text: `Shiloh Eitani goes above and beyond in everything about selling homes!`,
  },
  {
    id: 23,
    name: "Suzanne",
    text: `Shiloh Eitani helped me buy a home in Northern Virginia's Copeland Park neighbourhood in January 2021. There are very few properties on the Northern Virginia market and you have to move fast. Shiloh Eitani gave me all the information I needed in a very short period of time and explained clearly how to proceed to make an offer. I could count on her at every step, before and after my offer was accepted. She always answered quickly all my questions. She is supportive, knowledgeable and professional. But there is more: she is also a great person. I highly recommend her services to friends and family.`,
  },
  {
    id: 24,
    name: "Virginia",
    text: `What really sets Shiloh Eitani apart is her heart. When our first offer didn't get accepted she followed up with us the next day with words of encouragement, and that really made us feel comforted. It's personal touches like this that really made the experience with her so great. For first time buyers the process can be really overwhelming and Shiloh Eitani took the time to patiently walk us through each step, always willing to dig up the information we were looking for and making sure we were comfortable and informed every step of the way. We cannot thank her enough for her help with our new home!`,
  },
];

const PAGE = 6;

const banners = [{ url: "/banner/ban1.jpg" }, { url: "/banner/ban2.jpg" }, { url: "/banner/ban3.jpg" }];

function ReviewCard({ t, index }) {
  const [open, setOpen] = useState(false);
  // Sab cards barabar — koi "featured" treatment nahi.
  // Height content ke hisaab se masonry mein natural vary karti hai.
  const long = t.text.length > 220;

  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      className="mb-5 break-inside-avoid"
    >
      <div
        className="relative overflow-hidden rounded-3xl border border-white bg-white/85 p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl sm:p-7"
        style={{ color: DARK }}
      >
        <Quote size={36} style={{ color: TEAL }} aria-hidden="true" />

        {t.rating && (
          <div className="mt-4 flex gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
            {Array.from({ length: t.rating }, (_, i) => (
              <Star key={i} size={16} className="fill-[#FFC107] text-[#FFC107]" />
            ))}
          </div>
        )}

        <blockquote
          className={`mt-4 leading-relaxed text-[15px] ${
            long && !open ? "line-clamp-6" : ""
          }`}
        >
          {t.text}
        </blockquote>

        {long && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="mt-3 inline-flex items-center gap-1 text-sm font-extrabold"
            style={{ color: TEAL }}
          >
            {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {open ? "Show less" : "Read more"}
          </button>
        )}

        <figcaption className="mt-6 flex items-center gap-3">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold"
            style={{ background: `linear-gradient(135deg, ${MINT}, ${GREEN})`, color: DARK }}
          >
            <UserRound size={22} aria-hidden="true" />
          </span>
          <span>
            <span className="block font-extrabold">{t.name}</span>
            {t.source && (
              <a href={t.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold underline">
                Read original review
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
          </span>
        </figcaption>
      </div>
    </motion.figure>
  );
}

export default function TestimonialsSection() {
  const [count, setCount] = useState(PAGE);
  const hasMore = count < testimonials.length;
  const [slide, setSlide] = useState(0);

  // Har 5 second baad background image badalti hai
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setSlide((i) => (i + 1) % banners.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative w-full overflow-hidden py-16 sm:py-24 lg:py-28">
        {/* ===== BACKGROUND: IMAGE SLIDESHOW ===== */}
        <div className="absolute inset-0" aria-hidden="true">
          {banners.map((banner, i) => (
            <Image
              key={banner.url}
              src={banner.url}
              alt=""
              fill
              sizes="100vw"
              className={`object-cover transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          {/* Brand color overlay taake text saaf parha jaye */}
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(180deg, ${DARK}E6 0%, ${DARK}B3 45%, ${TEAL}CC 100%)` }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
            <span
              className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-extrabold uppercase tracking-[0.3em]"
              style={{ backgroundColor: MINT, color: DARK }}
            >
              <MessageSquareQuote size={16} aria-hidden="true" />
              Client Stories
            </span>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              What Our Clients Say
            </h2>
            <p className="mt-5 font-medium leading-relaxed text-white/90">
              {"Nothing means more to me than helping my clients feel supported, informed, and confident throughout their move. I’m grateful for the trust they’ve placed in me, and I’m proud to share a few of their experiences below."}
            </p>
          </div>

          {/* Masonry wall */}
          <div className="gap-5 md:columns-2 lg:columns-3">
            {testimonials.slice(0, count).map((t, i) => (
              <ReviewCard key={t.id || i} t={t} index={i} />
            ))}
          </div>

          {testimonials.length > PAGE && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setCount(hasMore ? count + PAGE : PAGE)}
                className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-xl transition hover:-translate-y-1"
                style={{ backgroundColor: DARK }}
              >
                {hasMore ? "Load more stories" : "Show fewer"}
                {hasMore ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
              </button>
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}