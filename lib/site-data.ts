export type NavLink = {
  label: string;
  href: string;
};

export const mainLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
];

export const pageLinks: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/haq" },
  { label: "Contact", href: "/contact" },
];

export const utilityLinks: NavLink[] = [
  { label: "Style Guide", href: "/" },
  { label: "Changelog", href: "/" },
  { label: "License", href: "/" },
];

export const services = [
  {
    id: "web-development",
    name: "Web Development & Design",
    icon: "/images/6824b12627bf60260ad2c6ca_Icon (8).svg",
    image: "/images/6824b00ce593b77986dd1a99_Image (5).webp",
    description:
      "We design and develop modern, responsive websites that perform across all devices.",
    tags: ["Email Marketing", "Content Marketing", "SEO Optimize"],
    detail:
      "From the first wireframe to the final deploy, we build fast, accessible, and conversion-focused web experiences. Our team combines thoughtful design with clean engineering so your brand looks sharp and performs reliably.",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    icon: "/images/6824b024ff7a6100fe364007_Icon (12).svg",
    image: "/images/6835f45dced81f853b2745b9_sevices-image-2.webp",
    description:
      "We drive traffic, engagement, and conversions through smart digital marketing strategies.",
    tags: ["Email Marketing", "Content Marketing", "SEO Optimize"],
    detail:
      "We plan, launch, and optimize campaigns across search, social, email, and content channels. Every decision is tied to measurable outcomes, from audience research and messaging to landing pages and reporting.",
  },
  {
    id: "ecommerce",
    name: "E-commerce Solutions",
    icon: "/images/6824b0654dbed45aab34bbac_Icon (11).svg",
    image: "/images/6835f449466c446fd02239ad_sevices-image-3.webp",
    description:
      "We create powerful e-commerce websites that boost sales and enhance user experience.",
    tags: ["Email Marketing", "Content Marketing", "SEO Optimize"],
    detail:
      "We design online storefronts that make discovery, consideration, and checkout feel effortless. Our work includes product architecture, visual design, payment flows, and performance tuning.",
  },
  {
    id: "branding",
    name: "Branding & Graphic Design",
    icon: "/images/6824b0d3e4949d65543bb5c1_Icon (10).svg",
    image: "/images/6835f43530ff77208be0cac8_sevices-image-4.webp",
    description:
      "We craft bold, creative visuals that elevate your brand identity.",
    tags: ["Email Marketing", "Content Marketing", "SEO Optimize"],
    detail:
      "We develop distinctive visual identities, marketing assets, and brand systems that stay consistent across every touchpoint and scale as your business grows.",
  },
  {
    id: "consulting",
    name: "Consulting & Strategy",
    icon: "/images/6824b024ff7a6100fe364007_Icon (12).svg",
    image: "/images/6835f39430c86fbaacd36f0b_sevices-image-5.webp",
    description:
      "Strategy that involves creating and sharing content on social a website's media platforms.",
    tags: ["Email Marketing", "Content Marketing", "SEO Optimize"],
    detail:
      "We help teams clarify goals, challenge assumptions, and choose the right channels and tools. Our engagement includes research, roadmap planning, and hands-on execution support.",
  },
];

export const projects = [
  {
    id: "pixel-pulse",
    name: "Pixel Pulse",
    text: "To perfectly using Typography, UX Consistency.",
    tag: "Artifical Intellegnce",
    image: "/images/6824aa7a9acfbe962a9a36eb_Image (3).webp",
  },
  {
    id: "engage360",
    name: "Engage360",
    text: "To perfectly using Typography, UX Consistency.",
    tag: "Health Care",
    image: "/images/6824aa271cc1ef74b6711de6_Image (4).webp",
  },
  {
    id: "ux-elevate",
    name: "UX Elevate",
    text: "To perfectly using Color Theory, Design Hierarchy.",
    tag: "UI/UX Design",
    image: "/images/6824aaab846bccd7c0924425_Image (2).webp",
  },
  {
    id: "interactive-design",
    name: "Interactive Design",
    text: "To perfectly using Typography, UX Consistency.",
    tag: "Artifical Intellegnce",
    image: "/images/6870a4540c866ee5735bad39_project-image-4.webp",
  },
  {
    id: "digital-masterpieces",
    name: "Digital Masterpieces",
    text: "To perfectly using Typography, UX Consistency.",
    tag: "Creative Art",
    image: "/images/6870a47a558a0cf5ad1764d0_project-image-5.webp",
  },
];

export type Project = (typeof projects)[number];

export const homeProjects = projects.slice(0, 3);

export const blogPosts = [
  {
    slug: "celebrates-major-milestone-in-digital-services",
    title: "Celebrates Major Milestone in Digital Services",
    category: "Creative Design",
    date: "02 April, 2023",
    detailDate: "19 May, 2025",
    image: "/images/682b0c293faa4ba66e25ada0_Blog Image 01.webp",
    excerpt:
      "A look at the milestones, momentum, and lessons that shaped our latest chapter in digital services.",
    content: [
      "In the digital marketplace, few eras have been as impactful as the rise of social media and mobile technology, starting in the late 2000s and extending into the 2010s. This era revolutionized the way businesses connect with consumers, opening up entirely new channels for communication, engagement, and commerce.",
      "Platforms like Facebook, Instagram, Twitter, and LinkedIn exploded in popularity, transforming marketing from a one-way broadcast model to a two-way conversation. Brands could now engage directly with their audience, gaining real-time feedback and creating personalized experiences.",
    ],
    quote: "This era laid the groundwork for a highly connected, always-online consumer culture.",
    paragraphs: [
      "As smartphones became ubiquitous, the focus shifted to mobile-friendly websites, apps, and mobile-optimized content. Mobile commerce surged, with businesses needing to adapt to consumers' increasing preference for shopping and browsing on their phones.",
    ],
    heading: "Key Transformations of This Era",
    list: [
      "The Social Media Boom",
      "Data-Driven Marketing",
      "Mobile-First Digital Strategy",
      "Content as Currency",
      "E-commerce Evolution",
    ],
    secondHeading: "Lasting Impact",
    secondParagraphs: [
      "This era laid the groundwork for a highly connected, always-online consumer culture. The proliferation of social media and mobile technology forever altered how businesses interact with their customers, making digital marketing a cornerstone of modern business strategies.",
    ],
    tags: ["Custom", "Responsive"],
  },
  {
    slug: "surpasses-expectations-with-latest-projects",
    title: "Surpasses Expectations with Latest Projects",
    category: "Design Trends",
    date: "02 April, 2023",
    image: "/images/682b0c09d2de89ef44eddcb2_Blog Image 02.webp",
    excerpt:
      "What separates a good project from a great one, and how our latest work keeps raising the bar.",
    content: [
      "Great work begins with a clear understanding of the problem, the audience, and the business goals. Our latest projects bring that discipline together with bold creative execution and thoughtful technical detail.",
      "Every project is shaped by research, collaboration, and a willingness to test, learn, and refine. The result is work that feels both purposeful and playful.",
    ],
    quote: "The best digital experiences feel invisible because every detail has a reason.",
    paragraphs: [
      "We measure success by the outcomes our clients care about: clearer communication, stronger engagement, and measurable progress. That means designing for real people and building for real constraints.",
    ],
    heading: "What Makes These Projects Stand Out",
    list: ["Clear strategy", "Distinctive design", "Reliable delivery"],
    secondHeading: "Looking Ahead",
    secondParagraphs: [
      "As technology and audience expectations continue to shift, we stay curious. The goal is not just to keep up, but to create work that remains useful long after the launch.",
    ],
    tags: ["Design", "Process"],
  },
  {
    slug: "leads-the-way-in-digital-product-transformation",
    title: "Leads the Way in Digital Product Transformation",
    category: "Brutalism",
    date: "02 April, 2023",
    image: "/images/682b0bd91805d2ffe189b554_Blog Image 03.webp",
    excerpt:
      "How digital product transformation changes the way teams think, build, and grow.",
    content: [
      "Digital product transformation is less about replacing tools and more about rethinking how people work, decide, and connect. It starts with a clear view of the journey and the value each step needs to deliver.",
      "Teams that embrace this shift tend to move faster because they share a common language for success. Design, engineering, and strategy become partners rather than sequential steps.",
    ],
    quote: "Transformation happens when the product, the process, and the people finally move together.",
    paragraphs: [
      "We help teams remove friction, clarify priorities, and build scalable systems. The focus stays on real user needs while leaving room for experimentation and growth.",
    ],
    heading: "A Practical Approach",
    list: ["Map the journey", "Remove friction", "Ship and learn"],
    secondHeading: "Building for What Comes Next",
    secondParagraphs: [
      "Modern products need to be adaptable. We design with flexibility in mind so improvements can arrive quickly without sacrificing quality or consistency.",
    ],
    tags: ["Product", "Strategy"],
  },
  {
    slug: "powerful-impact-in-digital-marketplace-in-one-era",
    title: "Powerful Impact in Digital Marketplace in One Era",
    category: "Design Trends",
    date: "02 April, 2023",
    image: "/images/6870a52b5d9622fa67dc94db_blog-image-4.webp",
    excerpt:
      "A snapshot of the forces shaping the digital marketplace and the opportunities ahead.",
    content: [
      "The digital marketplace moves quickly. New platforms, changing habits, and rising expectations create both pressure and opportunity for brands willing to listen and adapt.",
      "The most effective teams treat the marketplace as a living system. They watch behavior, test ideas, and make decisions with evidence rather than assumption.",
    ],
    quote: "Impact comes from understanding people, not just reaching them.",
    paragraphs: [
      "We help brands translate insight into clear positioning, memorable creative, and measurable campaigns. The goal is lasting relevance in a crowded field.",
    ],
    heading: "Shifting Priorities",
    list: ["Customer clarity", "Creative risk", "Performance learning"],
    secondHeading: "Opportunity in Motion",
    secondParagraphs: [
      "The brands that win will be those that stay curious, move with intention, and keep the customer at the center of every decision.",
    ],
    tags: ["Marketplace", "Growth"],
  },
  {
    slug: "essential-social-media-strategies-for-2024",
    title: "Essential Social Media Strategies for-2024",
    category: "Creative Design",
    date: "02 April, 2023",
    image: "/images/6870a514c53776c9e887ecbb_blog-image-5.webp",
    excerpt:
      "A practical framework for building social presence that feels authentic and converts.",
    content: [
      "Social media works best when it feels human. A strong strategy balances consistent publishing with genuine conversation, community, and a clear point of view.",
      "Start with the audience and the outcome. Then choose the platforms and formats that support both, instead of spreading thin across every channel.",
    ],
    quote: "Authenticity is a strategy, not a personality trait.",
    paragraphs: [
      "We help brands plan content, define voice, and measure what matters. The aim is to build trust over time and turn attention into meaningful action.",
    ],
    heading: "A Simple Framework",
    list: ["Know the audience", "Choose fewer channels", "Engage consistently"],
    secondHeading: "Measuring What Matters",
    secondParagraphs: [
      "Vanity metrics can be useful, but they are not the whole story. We track conversations, conversions, and retention to understand whether social media is contributing to the business.",
    ],
    tags: ["Social", "Content"],
  },
  {
    slug: "branding-in-the-digital-age-key-elements-to-consider",
    title: "Branding in the Digital Age Key Elements to Consider",
    category: "Brutalism",
    date: "02 April, 2023",
    image: "/images/6870a503b9d3800d97537449_blog-image-6.webp",
    excerpt:
      "The core elements of a strong brand in a fast-moving digital landscape.",
    content: [
      "A brand is more than a logo. It is the sum of how a company looks, sounds, behaves, and delivers. In digital channels, every interaction adds to or subtracts from that perception.",
      "Clear positioning, a distinctive visual system, and a consistent voice are essential. They help people recognize, remember, and trust the brand quickly.",
    ],
    quote: "Consistency turns a nice idea into a recognizable brand.",
    paragraphs: [
      "We help brands define their story, refine their visual identity, and apply it across web, social, and print. The goal is a system that is easy to use and hard to confuse.",
    ],
    heading: "Key Elements",
    list: ["Positioning", "Visual identity", "Voice and tone", "Consistency"],
    secondHeading: "Building a Lasting System",
    secondParagraphs: [
      "Good brand systems are practical. They provide clear guidelines while leaving room for creativity, so the identity can grow with the business.",
    ],
    tags: ["Branding", "Identity"],
  },
  {
    slug: "navigating-the-challenges-of-e-commerce-in-2025",
    title: "Navigating the Challenges of E-commerce in -2025",
    category: "Brutalism",
    date: "02 April, 2023",
    image: "/images/6870a4f252d71f5a5f57257b_blog-image-7.webp",
    excerpt:
      "Common e-commerce friction points and practical ways to improve the online shopping experience.",
    content: [
      "E-commerce success depends on more than a beautiful storefront. Speed, clarity, trust, and a smooth checkout all shape whether a visitor converts.",
      "We look at the whole journey: discovery, product pages, cart, and post-purchase. Small improvements in each stage can add up to a meaningful lift.",
    ],
    quote: "The best checkout feels like a conversation, not a hurdle.",
    paragraphs: [
      "Our work focuses on removing uncertainty, improving performance, and designing for mobile first. Every recommendation is tested against real behavior.",
    ],
    heading: "Where Friction Happens",
    list: ["Slow load times", "Unclear pricing", "Complex checkout", "Weak trust signals"],
    secondHeading: "A Better Path Forward",
    secondParagraphs: [
      "Start with the biggest drop-off points, fix them, and measure the result. Iterative improvement is usually more effective than a complete rebuild.",
    ],
    tags: ["E-commerce", "UX"],
  },
  {
    slug: "the-power-of-influencer-marketing-insights-and-tips",
    title: "The Power of Influencer Marketing Insights and Tips",
    category: "Creative Design",
    date: "02 April, 2023",
    image: "/images/6870a4e3be851c7fcc3bb881_blog-image-8.webp",
    excerpt:
      "How to choose partners, structure collaborations, and measure influencer campaigns effectively.",
    content: [
      "Influencer marketing can create authentic awareness and conversation, but it works best when partnerships are deliberate. Fit, audience, and creative brief matter more than follower count alone.",
      "Start with clear goals and a simple measurement plan. Give creators room to speak in their own voice while keeping brand message and legal requirements clear.",
    ],
    quote: "Great influencer work feels like a recommendation, not an advertisement.",
    paragraphs: [
      "We help brands identify the right partners, shape briefs, and analyze results. The focus is on durable relationships and measurable value.",
    ],
    heading: "Practical Tips",
    list: ["Prioritize fit", "Set clear expectations", "Test and scale"],
    secondHeading: "Building Long-Term Partnerships",
    secondParagraphs: [
      "One-off posts can work, but ongoing relationships often build stronger trust. Treat influencers as creative partners and give them the context to do their best work.",
    ],
    tags: ["Influencer", "Marketing"],
  },
  {
    slug: "revamping-brand-identity-success-story",
    title: "Revamping Brand Identity Success Story",
    category: "Design Trends",
    date: "02 April, 2023",
    image: "/images/6870a4d19d63bd36e1d33319_blog-image-9.webp",
    excerpt:
      "How a thoughtful brand identity refresh can create clarity and momentum.",
    content: [
      "A brand identity refresh is not just a visual update. It is a chance to clarify what the organization stands for and how it wants to be perceived.",
      "The strongest changes come from research and a clear point of view. New visuals then have something meaningful to express.",
    ],
    quote: "A refresh works best when it sharpens the story, not just the look.",
    paragraphs: [
      "We guide clients through discovery, strategy, design, and rollout. The result is a coherent identity that teams can use confidently across channels.",
    ],
    heading: "The Refresh Process",
    list: ["Discover", "Refine", "Design", "Roll out"],
    secondHeading: "A Success Story in Brief",
    secondParagraphs: [
      "With a clearer identity and consistent application, the brand becomes easier to recognize, remember, and connect with. That clarity creates momentum across every touchpoint.",
    ],
    tags: ["Branding", "Identity"],
  },
];

export type BlogPost = (typeof blogPosts)[number];

export const teamMembers = [
  { name: "Mr. Jorche Milton", role: "CTO, Co-founder", image: "/images/682a0071c23b89be6dd4bf6d_Team 01.webp" },
  { name: "Robert Jhonson", role: "Head of HR", image: "/images/682a007854277b39dc67cf7f_Team 02.webp" },
  { name: "Mr. Robert Jhonson", role: "Head of Engineer", image: "/images/682a008141e2a4ca9e940ee1_Team 03.webp" },
  { name: "Mrs. Emily Sophia", role: "Head of Design", image: "/images/682a008c52f601287f3d5ab3_Team 04.webp" },
  { name: "Mr. Jorche Milton", role: "CTO, Co-founder", image: "/images/6870a6859b9661229d406faf_team-4.webp" },
  { name: "Robert Jhonson", role: "Head of HR", image: "/images/6870a68a285f8107fe70b198_team-5.webp" },
  { name: "Mr. Robert Jhonson", role: "Head of Engineer", image: "/images/6870a68c57d4fa33fb15b173_team-7.webp" },
  { name: "Mrs. Emily Sophia", role: "Head of Design", image: "/images/6870a69fcf094b3e98782cf2_team-8.webp" },
];

export const galleryImages = [
  "/images/682abcd71ea4f0f0fca4c269_Gallery Image 01.webp",
  "/images/682abcde342cbd3edf04eb28_Gallery Image 02.webp",
  "/images/682abce5722bcd806489be4d_Gallery Image 03.webp",
  "/images/682abcedc23b89be6d37b211_Gallery Image 04.webp",
  "/images/682abcf5951455bc215d24a9_Gallery Image 05.webp",
  "/images/682abd0562b17387d3da74ab_Gallery Image 06.webp",
  "/images/682abd0e342cbd3edf04fd89_Gallery Image 07.webp",
  "/images/682abd1580a6522ae2a10ddd_Gallery Image 08.webp",
];

export const awards = [
  { name: "Digital Innovation", platform: "Digigo Platform", year: "2024", image: "/images/682ac7d71ba1f27de2c12d51_Award Image.webp" },
  { name: "InnovateXcel Award", platform: "Microsoft Platform", year: "2023", image: "/images/682acc934e245f2f79912144_Award Image 02.webp" },
  { name: "Digital Vanguard", platform: "Adobe Platform", year: "2022", image: "/images/682acdd1320ba2ec35ef3f29_Award Image 04.webp" },
  { name: "Mastermind", platform: "Behance Platform", year: "2021", image: "/images/682acc9f2ae7e2dc1d794467_Award Image 05.webp" },
  { name: "Digital Dynamo", platform: "Linkedin Platform", year: "2020", image: "/images/682acdd7b9e40105b85b58d2_Award Image 03.webp" },
];

export const testimonials = [
  {
    quote: "Great Agency!",
    text: "These applications deliver exceptional service with remarkable creativity and attention to customer needs. A fantastic experience overall..!",
    name: "Robert Kcarery",
    role: "Product Manger",
    image: "/images/6826ab8dd479049d12250c58_Image.webp",
  },
  {
    quote: "Great Agency!",
    text: "Outstanding Apps! They are very helpful & mindblowing to get services. Providing awesome care and creativity for customer satisfaction.",
    name: "Willium Jmaes",
    role: "Product Manger",
    image: "/images/6826ab9e437f61387bb8bbc9_Image (1).webp",
  },
  {
    quote: "Great Agency!",
    text: "Absolutely love these apps! Super useful and made with care. You can tell they put a lot of thought into keeping customers happy. Super helpful and creative.",
    name: "Robert Kcarery",
    role: "Product Manger",
    image: "/images/6826ab8dd479049d12250c58_Image.webp",
  },
];

export const faqs = [
  {
    question: "What services does your agency offer?",
    answer:
      "We specialize in a full range of digital services including web design and development, digital marketing, SEO, social media management, content creation, branding, UI/UX design, and more.",
  },
  {
    question: "How do you determine project pricing?",
    answer:
      "Project pricing depends on factors like project scope, complexity, timeline, and required resources. We assess your specific needs and provide a customized quote based on the work involved.",
  },
  {
    question: "What’s your typical project timeline?",
    answer:
      "Our typical project timeline varies based on the project's complexity, scope, and requirements. Smaller projects may take a few weeks, while larger or more complex ones can take several months.",
  },
  {
    question: "Can you help redesign an existing website?",
    answer:
      "Yes! We can help redesign your existing website to improve its look, functionality, and performance. Whether you need a modern refresh, better user experience, or enhanced features, we tailor the redesign to meet your goals. Contact us to discuss your vision!",
  },
  {
    question: "Do you offer SEO services?",
    answer:
      "Yes! We offer SEO services to help improve your website’s visibility, search rankings, and organic traffic. Our services include keyword optimization, technical SEO, content strategy, and performance tracking. Let’s discuss how we can boost your online presence!",
  },
  {
    question: "How do you handle branding projects?",
    answer:
      "We handle branding projects by first understanding your business, target audience, and goals. Our process includes research, strategy development, logo and visual identity creation, and brand messaging.",
  },
  {
    question: "Can you help with social media management?",
    answer:
      "Yes! We offer social media management services, including content creation, scheduling, engagement, and performance tracking.",
  },
];

export const contacts = [
  {
    city: "New York",
    address: "125 Madison Ave, Suite 400, New York, NY 10016",
    email: "hello@digital.com",
    phone: "212-555 0198",
  },
  {
    city: "Australia",
    address: "22 King Street, Level 5, Sydney NSW 2000, Australia",
    email: "hello@example.com",
    phone: "02-5550 1234",
  },
  {
    city: "London, UK",
    address: "84 Camden High Street, London NW1 0LT, United Kingdom",
    email: "info@example.com",
    phone: "+44 20 7946 0321",
  },
];

export const footerLinks = {
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Our Portfolio", href: "/portfolio" },
    { label: "Blogs", href: "/blog" },
    { label: "Faq's", href: "/haq" },
    { label: "Contact Us", href: "/contact" },
  ],
  services: [
    { label: "Web Development", href: "/services" },
    { label: "Digital Marketing", href: "/services" },
    { label: "E-commerce Solutions", href: "/services" },
    { label: "Graphic Design", href: "/services" },
    { label: "Consulting & Strategy", href: "/services" },
  ],
};