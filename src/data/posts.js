// Blog articles. Add, remove or edit posts here; the Blog page builds itself.
// - Newest first: the top three become the "Recent" section.
// - image: a URL, or null to use the coloured placeholder.
// - body: array of paragraphs; a string starting with "## " becomes a sub-heading.
// These are sample articles. Replace them with your own content.
export const POSTS = [
  {
    id: 'brand-awareness-on-a-budget',
    title: 'Building Brand Awareness Without a Big Budget',
    category: 'Branding',
    date: '2026-11-18',
    readTime: 6,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Proven tactics to make your brand unforgettable in a crowded online world, without paying for reach you do not need.',
    body: [
      'Awareness is not about being seen by everyone. It is about being remembered by the right people. Small brands often chase volume when a focused audience would do far more for them.',
      '## Start with one clear message',
      'Before you post anything, decide the one thing you want people to remember about you. Every page, caption and email should reinforce it. Repetition feels boring to you and memorable to them.',
      '## Show up where your customers already are',
      'You do not need to be on every platform. Pick the two or three places your customers actually spend time and do them well. Consistency beats presence everywhere.',
      '## Let other people tell your story',
      'Customer stories, partnerships and collaborations carry more trust than your own claims. Ask happy customers for a quote, a review or a short video and share it widely.'
    ],
    takeaways: ['Choose one message and repeat it everywhere', 'Focus on two or three channels, not ten', 'Use customer stories as proof']
  },
  {
    id: 'seo-in-plain-language',
    title: 'SEO in Plain Language: What Actually Moves the Needle',
    category: 'Content & SEO',
    date: '2026-11-10',
    readTime: 7,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Skip the jargon. Here are the handful of search habits that make the biggest difference to your visibility.',
    body: [
      'SEO has a reputation for being mysterious. In practice, a few fundamentals do most of the work, and they are within reach of any business.',
      '## Write for the questions people ask',
      'Start with the real words your customers type into search. Answer those questions clearly, in your own voice, on pages that are easy to read.',
      '## Fix the basics first',
      'A site that loads slowly, breaks on mobile or hides its pages from search engines will struggle no matter how good the writing is. Get the technical foundations right before anything else.',
      '## Be patient and keep going',
      'SEO compounds. The first months can feel quiet, then results build on each other. Treat it as an asset that grows, not a campaign that ends.'
    ],
    takeaways: ['Answer real customer questions', 'Fix speed and mobile issues first', 'Expect results to build over months']
  },
  {
    id: 'welcome-email-sequence',
    title: 'The Welcome Email Sequence Every Brand Needs',
    category: 'Email & Automation',
    date: '2026-11-03',
    readTime: 5,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'New subscribers are at their most interested on day one. Here is how to make those first emails count.',
    body: [
      'When someone joins your list, they are telling you they are interested right now. A good welcome sequence turns that moment into a relationship.',
      '## Email one: say hello and deliver',
      'Send it immediately. Thank them, set expectations for what they will receive, and deliver anything you promised, such as a discount or a guide.',
      '## Email two: tell your story',
      'A day or two later, share who you are and why you do what you do. People buy from brands they feel they know.',
      '## Email three: make it easy to take the next step',
      'Point them to your most helpful content or your best-selling product, with one clear button. Avoid giving them five choices.'
    ],
    takeaways: ['Send the first email immediately', 'Tell your story before you sell', 'Give one clear next step']
  },
  {
    id: 'what-makes-a-website-convert',
    title: 'Seven Things That Make a Website Convert',
    category: 'Web & Ecommerce',
    date: '2026-10-27',
    readTime: 6,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'A good-looking site is not enough. These seven elements turn visitors into enquiries and customers.',
    body: [
      'Traffic is only useful if people do something once they arrive. These are the elements we check first when a site is not converting.',
      '## The essentials',
      'A clear promise in the first screen, one obvious call to action, fast loading, and a layout that works perfectly on a phone.',
      '## The trust builders',
      'Customer reviews, recognisable logos, real photos and simple ways to get in touch tell visitors it is safe to buy.',
      '## The finishing touch',
      'Remove anything that does not help the visitor decide. Every extra link, banner or option is a reason to leave.'
    ],
    takeaways: ['One clear call to action per page', 'Speed and mobile come first', 'Show proof that people trust you']
  },
  {
    id: 'shopify-launch-checklist',
    title: 'Launching on Shopify: A First-Month Checklist',
    category: 'Web & Ecommerce',
    date: '2026-10-20',
    readTime: 8,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Everything to get right before and after you open your store, from product pages to your first campaign.',
    body: [
      'Opening a store is the easy part. The first month decides whether it gets traction. Use this checklist to launch with confidence.',
      '## Before you open',
      'Write product pages that answer the questions a customer would ask in person. Use clear photos, honest descriptions and simple shipping and returns information.',
      '## Make checkout effortless',
      'Test the whole buying journey on your phone. Fewer steps, clear costs and trusted payment options reduce abandoned carts.',
      '## After launch',
      'Set up a welcome email, collect your first reviews and watch where visitors drop off. Small fixes in month one pay off for years.'
    ],
    takeaways: ['Write product pages for real questions', 'Test checkout on a phone', 'Collect reviews from your first customers']
  },
  {
    id: 'content-calendar-you-will-follow',
    title: 'How to Build a Content Calendar You’ll Actually Follow',
    category: 'Content & SEO',
    date: '2026-10-13',
    readTime: 5,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'The best calendar is the one you stick to. Keep it small, flexible and tied to what your customers need.',
    body: [
      'Most content calendars fail because they are too ambitious. A realistic plan you follow beats a perfect one you abandon in week three.',
      '## Start small',
      'Commit to a rhythm you can maintain for six months, such as two social posts a week and one longer piece a month.',
      '## Plan around themes',
      'Pick a theme for each month tied to a customer question or a business goal. It makes ideas easier to find and your message easier to follow.',
      '## Leave room to react',
      'Keep a few slots free for news, trends and customer questions. Flexibility keeps content fresh.'
    ],
    takeaways: ['Choose a rhythm you can sustain', 'Plan around monthly themes', 'Leave space for the unexpected']
  },
  {
    id: 'automation-mistakes-to-avoid',
    title: 'Five Marketing Automation Mistakes to Avoid',
    category: 'Email & Automation',
    date: '2026-10-06',
    readTime: 6,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Automation saves hours when it is set up well and annoys customers when it is not. Watch out for these five.',
    body: [
      'Automation is powerful because it runs without you. That is also why a small mistake can reach thousands of people before you notice.',
      '## Common pitfalls',
      'Sending the same message to everyone, forgetting to pause flows when someone buys, writing robotic copy, ignoring unsubscribes and never reviewing results.',
      '## How to fix them',
      'Segment your audience, add exit rules to every flow, write as you would speak, and check performance monthly. Treat automation as a living system.'
    ],
    takeaways: ['Segment before you automate', 'Add exit rules to every flow', 'Review results every month']
  },
  {
    id: 'influencer-fit-beats-followers',
    title: 'Choosing Influencers: Fit Beats Follower Count',
    category: 'Growth',
    date: '2026-09-29',
    readTime: 5,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'A smaller creator your audience trusts will often outperform a famous one who does not fit your brand.',
    body: [
      'Big follower numbers are tempting, but reach is not the same as results. The right partner is someone your customers already listen to.',
      '## What to look for',
      'Check that their audience matches yours, their content feels genuine and their followers actually engage. A small, loyal community is worth more than a large, passive one.',
      '## How to work together',
      'Give creators room to tell your story in their own voice, agree clear goals up front, and track results with a unique link or code.'
    ],
    takeaways: ['Audience fit matters more than size', 'Let creators use their own voice', 'Track results with unique links']
  },
  {
    id: 'is-your-marketing-working',
    title: 'How to Tell If Your Marketing Is Working',
    category: 'Growth',
    date: '2026-09-22',
    readTime: 6,
    author: '29th Media Team',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Likes and clicks feel good, but they do not pay the bills. Here is how to measure what matters.',
    body: [
      'Marketing only works if it makes the business better. The trick is choosing a few numbers that connect your activity to real results.',
      '## Pick a small set of metrics',
      'Start with the goal, then work backwards. For most businesses that means enquiries, sales, cost per customer and return on spend.',
      '## Report in plain language',
      'A report you cannot understand is a report you will not use. Ask for clear explanations of what moved, why, and what happens next.'
    ],
    takeaways: ['Tie every metric to a business goal', 'Track cost per customer', 'Insist on plain-language reports']
  },
  {
    id: 'consistent-branding-builds-trust',
    title: 'Why Consistent Branding Builds Trust',
    category: 'Branding',
    date: '2026-09-15',
    readTime: 4,
    author: '29th Media Team',
    image: null,
    excerpt: 'When your look, tone and message match everywhere, people recognise you faster and trust you sooner.',
    body: [
      'People rarely trust brands that look different every time they meet them. Consistency tells customers you are reliable.',
      '## Write it down',
      'A simple set of brand guidelines, covering colours, fonts, tone of voice and logo use, keeps everyone on the team aligned.',
      '## Check it regularly',
      'Review your website, social profiles and emails every few months. Small drifts add up to a brand that feels disorganised.'
    ],
    takeaways: ['Document your brand rules', 'Audit every touchpoint regularly', 'Consistency signals reliability']
  }
];

export const BLOG_CATEGORIES = ['All', 'Branding', 'Content & SEO', 'Email & Automation', 'Web & Ecommerce', 'Growth'];
