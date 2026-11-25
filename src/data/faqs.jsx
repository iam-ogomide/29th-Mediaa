import { Link } from 'react-router-dom';

// FAQ content. Add, remove or edit questions here. `plain` is the text used by the search box.
export const FAQ_CATEGORIES = [
  {
    id: "branding",
    title: "Branding & Identity",
    items: [
      { q: "What is the difference between a logo and a brand?", a: "A logo is a single mark. A brand is everything people feel and expect when they meet your business: your voice, visuals, values and the experience you deliver. The logo is just the signature on top." },
      { q: "Why does consistent branding matter?", a: "When your colours, tone and messaging match everywhere, people recognise you faster and trust you sooner. Mixed signals make a business look careless, and that costs you sales." },
      { q: "How long does a brand identity project take?", a: "Most projects take around four to six weeks, from discovery through concepts, feedback and final files. The exact timing depends on how many rounds of feedback you need and how quickly we get your input." },
      { q: "What does a brand identity package include?", a: "Typically logo variations, a colour palette, typefaces, tone of voice, usage rules and examples of the brand in use, so anyone on your team can apply it correctly." },
    ],
  },
  {
    id: "content",
    title: "Content Marketing & Video",
    items: [
      { q: "Why is content marketing important for my business?", a: "Helpful content reaches people while they are still researching, builds trust before they ever speak to you, supports your search rankings and keeps working long after it is published." },
      { q: "Which types of video work best for marketing?", a: "It depends on the goal. Short social clips are great for reach, customer stories build trust, and longer brand films help in higher-value sales. We pick the format that fits what you want to achieve." },
      { q: "How often should I publish new content?", a: "A realistic rhythm is a few social posts or short videos each week, a longer article each month and a regular email. Consistency matters far more than volume." },
    ],
  },
  {
    id: "email",
    title: "Email Marketing",
    items: [
      { q: "Is email marketing still effective?", a: "Yes. It consistently delivers strong returns, and your list belongs to you, so you can reach customers without depending on a social platform\u2019s algorithm." },
      { q: "What types of emails should my business send?", a: "A complete setup usually covers a welcome sequence, nurture emails, promotions, a regular newsletter, post-purchase follow-ups and re-engagement for people who have gone quiet." },
    ],
  },
  {
    id: "digital",
    title: "General Digital Marketing",
    items: [
      { q: "What is digital marketing, and why does my business need it?", a: "It is promoting your business through online channels such as search, social, email and your website. Most customers now research and choose online, and digital marketing lets you measure what works." },
      { q: "How is digital marketing different from traditional marketing?", a: "Digital offers sharper targeting and clearer measurement. Traditional channels can reach a wide audience but are harder to track. Many brands get the best results by combining the two." },
      { q: "How long does it take to see results?", a: "Paid ads can bring in enquiries within days. SEO, content and brand awareness take months to build, but they compound over time and keep paying back." },
      { q: "How much should I budget for digital marketing?", a: "Many businesses spend somewhere between 5% and 15% of revenue, depending on their stage and goals. We will help you set a figure that fits your targets during your first conversation." },
      { q: "Which channels work best for small businesses?", a: "It depends on where your customers are. Search, Instagram, Facebook, LinkedIn for B2B, email and short-form video are common starting points. We recommend focusing on two or three and doing them well." },
      { q: "What is the difference between organic and paid marketing?", a: "Organic marketing builds lasting visibility without paying for each view, but it takes time. Paid marketing is faster, but it stops when the spending stops. Using both gives you speed and staying power." },
    ],
  },
  {
    id: "paid",
    title: "Paid Advertising",
    items: [
      { q: "What is PPC and how does it work?", a: "Pay-per-click means you only pay when someone clicks your ad. Your ads compete in an auction for chosen keywords or audiences and lead people to a page built to turn them into customers." },
      { q: "How much does Google Ads cost?", a: "There is no fixed price. You set the budget and the platform spends within it. What matters more than the cost of a click is the return you earn on your ad spend." },
      { q: "What is the difference between Google Ads and Facebook Ads?", a: "Google reaches people who are actively searching for what you sell. Meta ads (Facebook and Instagram) create demand by putting your offer in front of the right audience. They work well together." },
      { q: "How do I know if my campaign is working?", a: "A campaign works when it earns back more than it costs. We track click-through rate, cost per click, conversion rate, cost per customer and return on ad spend, and explain them in plain language." },
      { q: "Can I run ads myself, or do I need an agency?", a: "You can run them yourself, but common mistakes waste budget quickly. Specialist management often pays for itself through better targeting and fewer wasted clicks." },
    ],
  },
  {
    id: "pricing",
    title: "Pricing & Plans",
    items: [
      { q: "How are your plans priced?", plain: "We offer three monthly plans: Beginners at $799, Professional at $999 and Enterprise at $1035. Each lists exactly what is included. See the pricing section for the full breakdown.", a: (<>We offer three monthly plans: Beginners at $799, Professional at $999 and Enterprise at $1035. Each lists exactly what is included. See the <Link to="/#pricing">pricing section</Link> for the full breakdown.</>) },
      { q: "Is there a minimum contract period?", a: "Plans run month to month. Marketing takes a few months to build momentum, so we suggest committing to at least three months, but we will never hold you to a contract that is not delivering value." },
      { q: "Are there costs beyond the plan fee?", a: "Possibly. Money you spend on advertising platforms, printing and third-party assets such as stock images or licensed music is separate from your plan. We tell you about any extra costs upfront, before anything is spent." },
    ],
  },
  {
    id: "social",
    title: "Social Media",
    items: [
      { q: "What is the difference between social media management and social media marketing?", a: "Management is the day-to-day work: posting, replying and keeping your profiles active. Marketing adds strategy, paid campaigns and goals tied to business results. Management is one part of marketing." },
    ],
  },
  {
    id: "website",
    title: "Websites, SEO & Online Stores",
    items: [
      { q: "Why might my website need a redesign?", a: "If it loads slowly, looks poor on mobile, has no clear next step for visitors or feels dated, it is likely costing you customers. A good website works as a sales tool, not just a brochure." },
      { q: "What is the difference between UI and UX design?", a: "UI is how a site looks: layout, colours and type. UX is how it works and feels to use. A great website needs both, so we design them together." },
      { q: "What makes a website turn visitors into customers?", a: "A clear promise, one obvious call to action, fast loading, a smooth mobile experience, social proof and trust signals, and easy ways to get in touch." },
      { q: "What does SEO involve?", a: "SEO helps the right people find you in search. It covers technical health, the words your customers use, useful content and links from other sites. It takes time, but the traffic it builds is lasting." },
      { q: "Can you build and grow my online store?", a: "Yes. We launch and grow online stores, including on Shopify, with a streamlined shopping experience that makes browsing and buying feel effortless." },
    ],
  },
  {
    id: "working",
    title: "Working With 29th Media",
    items: [
      { q: "What makes 29th Media different from other agencies?", a: "We act like part of your team, not a distant vendor. You get proactive communication, honest reporting and a full-service offer that covers strategy, brand, content, campaigns and growth under one roof." },
      { q: "How does the process work?", a: "It starts with a discovery call to understand your goals. Then we send a proposal, onboard you, run the work and review performance together on a regular schedule." },
      { q: "Do I own the work you create?", a: "Yes. Once payment is complete, the creative work and content made for you belong to you, and we hand over the final files, including source files where they apply." },
      { q: "Do you work with businesses anywhere in the world?", a: "Yes. Most of our work is delivered remotely, so we work with clients around the world. For video or print work, we plan logistics around your project." },
      { q: "How are results measured and reported?", a: "Every plan includes reporting: a simple monthly report on Beginners, weekly and monthly analytics on Professional, and real-time dashboards with a designated account manager on Enterprise." },
      { q: "Can I change my plan later?", a: "Yes. Plans are designed as a growth path, so you can move up as your needs grow without starting from scratch." },
      { q: "What do you need from me to get started?", a: "A short overview of your business, your goals, your target audience, any brand assets you already have, access to the relevant accounts and a few competitors you admire. We help fill in the gaps." },
    ],
  },
];
