import Image from "next/image";
import { Header } from "./header";

const services = [
  {
    title: "Research",
    description:
      "Structured market research, company study, and decision support for investors who want clarity before taking action.",
  },
  {
    title: "Education",
    description:
      "Practical learning experiences focused on market basics, risk awareness, portfolio thinking, and disciplined investing.",
  },
  {
    title: "Investment",
    description:
      "Consultation-led guidance to help align market opportunities with goals, time horizon, and risk comfort.",
  },
];

const philosophy = [
  "Research before recommendations",
  "Risk-first thinking",
  "Education-led decisions",
  "Long-term discipline",
];

const learningCards = [
  {
    title: "Upcoming Programs",
    description:
      "Join our latest workshops, challenges, and professional training programs designed to help you improve your market knowledge and trading skills.",
    action: "View Upcoming Programs",
    href: "#contact",
  },
  {
    title: "Testimonials & Success Stories",
    description:
      "Discover how SMART has helped investors and traders improve their understanding of the stock market, develop disciplined trading habits, and build confidence in their decision-making.",
    action: "Real Stories. Real Learning. Real Growth.",
    href: "#resources",
  },
  {
    title: "Free Resource Library",
    description:
      "Access beginner-friendly resources, learning guides, and practical market education materials created to support informed financial decisions.",
    action: "Explore Free Resources",
    href: "#resources",
  },
];

const trainingFramework = [
  {
    level: "A. Primary Level — Stock Market & Financial Literacy",
    summary: "Build a strong foundation before entering the market.",
    topics: [
      "Stock Market Fundamentals",
      "Financial Literacy",
      "Market Structure & Terminology",
      "Understanding Stocks & Investments",
      "Basics of Market Participation",
    ],
    bestFor: "Complete Beginners",
  },
  {
    level: "B. Secondary Level — Technical Analysis",
    summary: "Learn to read the market with confidence.",
    topics: [
      "Technical Analysis Fundamentals",
      "Candlestick Patterns",
      "Price Action Analysis",
      "Chart Reading",
      "Technical Indicators",
      "Trend Analysis",
    ],
    bestFor:
      "Learners who understand the basics and want to analyze the market effectively.",
  },
  {
    level: "C. Intermediate Level — Strategy & Risk Management",
    summary: "Transform knowledge into a structured trading approach.",
    topics: [
      "Risk Management",
      "Trading Strategy Development",
      "Backtesting",
      "Forward Testing",
      "Portfolio Management",
    ],
    bestFor: "Traders looking to build a systematic and disciplined trading process.",
  },
  {
    level: "D. Graduate Level — Advanced Stock Analysis",
    summary: "Develop a structured process for identifying opportunities.",
    topics: [
      "Stock Screening",
      "Watchlist Creation",
      "Trade Journaling",
      "Post-Trade Analysis",
      "Performance Evaluation",
    ],
    bestFor: "Traders seeking to improve consistency and decision-making.",
  },
  {
    level: "E. Post Graduate Level — Trader Mindset & Discipline",
    summary: "Master the psychology behind successful trading.",
    topics: [
      "Trading Psychology",
      "Emotional Control",
      "Decision Making",
      "Discipline Building",
      "Professional Trader Mindset",
    ],
    bestFor: "Traders focused on long-term growth and consistency.",
  },
];

const freeCourses = [
  {
    title: "Financial Literacy",
    description:
      "Learn the essential principles of money management, investing, and financial planning.",
  },
  {
    title: "Candlestick Basics",
    description:
      "Understand the fundamentals of candlestick analysis, the psychology behind candlesticks, and chart interpretation.",
  },
];

const paidPrograms = [
  {
    title: "SMART Technical Analysis Simplified",
    status: "Workshop Model",
    description:
      "A comprehensive practical training program designed to help participants understand and apply technical analysis in real market conditions.",
  },
  {
    title: "Risk Management Program",
    status: "Coming Soon",
    description:
      "Learn how to protect capital, manage risk effectively, and develop sustainable trading habits.",
  },
];

const programBenefits = [
  "Interactive workshop-based learning",
  "Expert mentorship",
  "One week of real-time market support",
  "SMART community membership access",
];

const courseModules = [
  ["Module 01 - Introduction to Technical Analysis", "Understand how technical analysis works and why traders use it."],
  ["Module 02 - Charting Tools", "Learn essential charting tools used by market participants."],
  ["Module 03 - Reading Charts", "Interpret price charts and identify important market information."],
  ["Module 04 - Market Structure & Dow Theory", "Understand trends, market phases, and Dow Theory principles."],
  ["Module 05 - Support & Resistance", "Identify important price levels and market reaction zones."],
  ["Module 06 - Trendlines & Channels", "Analyze market direction and trend behavior."],
  ["Module 07 - Supply & Demand", "Understand how market participants influence price movement."],
  ["Modules 08-09 - Candlestick Patterns", "Learn major candlestick formations and their significance."],
  ["Modules 10-11 - Chart Patterns", "Identify and interpret common chart formations."],
  ["Module 12 - Volume Analysis", "Use volume to confirm and analyze market movements."],
  ["Module 13 - Moving Averages", "Apply moving averages for trend analysis."],
  ["Module 14 - RSI", "Understand Relative Strength Index and practical applications."],
  ["Module 15 - Bollinger Bands", "Analyze volatility and price behavior using Bollinger Bands."],
  ["Module 16 - Integrated Market Analysis", "Combine multiple technical concepts into a structured analysis process."],
  ["Module 17 - Risk Management Fundamentals", "Understand the importance of protecting capital and managing risk."],
];

const resourceItems = [
  "Educational PDFs",
  "Recommended Books",
  "Trading Checklists",
  "Templates",
  "Trading Journals",
  "Investment Worksheets",
  "Market Guides",
];

const toolGroups = [
  {
    title: "Investment Calculators",
    tools: ["SIP Calculator", "Compound Interest Calculator", "Retirement Calculator"],
  },
  {
    title: "Trading Calculators",
    tools: ["Position Size Calculator", "Risk-Reward Calculator", "Break-Even Calculator"],
  },
  {
    title: "Financial Planning Tools",
    tools: ["Financial Freedom Calculator", "Wealth Target Calculator", "Goal Planning Calculator"],
  },
];

export default function Home() {
  return (
    <main>
      <Header />

      <section className="relative overflow-hidden">
        <div className="hero-bg absolute inset-0 -z-10" />
        <div className="mx-auto grid min-h-[calc(100vh-97px)] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
          <div>
            <p className="eyebrow">Research | Education | Investment</p>
            <h1>
              Learn to read real market moves with strategy, risk, and discipline.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Smart Growth Ventures helps learners understand price action,
              buying zones, risk-reward planning, and disciplined exits through
              practical stock market education and guided analysis.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="button-primary button-large">
                Book a Consultation
              </a>
              <a href="#training" className="button-secondary button-large">
                Explore Training/Courses
              </a>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {["Market Research", "Investor Education", "Strategy Consultation"].map(
                (item) => (
                  <div key={item} className="mini-card">
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="hero-panel" aria-label="Stock market technical analysis visual">
            <div className="chart-card analysis-card">
              <div className="flex items-start justify-between gap-4 analysis-card-header">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--gold-dark)]">
                    Practical Market Analysis
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-[var(--ink)]">
                    Entry, target, exit, and risk in one structured view.
                  </h2>
                </div>
                <span className="rounded-full bg-[var(--gold)] px-4 py-2 text-sm font-bold text-white">
                  NEPSE
                </span>
              </div>

              <figure className="analysis-image-wrap">
                <Image
                  src="/nepse-risk-reward-chart.png"
                  alt="NEPSE candlestick chart showing a buying zone, target, stop loss, and risk-reward planning"
                  width={1600}
                  height={900}
                  priority
                  className="analysis-image"
                />
              </figure>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {philosophy.map((item) => (
                  <div key={item} className="check-item">
                    <span aria-hidden="true">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="training" className="section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="learning-intro">
            <p className="eyebrow">Training/Courses</p>
            <h2>Learn how the stock market actually works.</h2>
            <div className="learning-copy">
              <p>
                Build the knowledge, skills, and confidence needed to navigate
                the stock market through practical education, real-market
                insights, and expert mentorship.
              </p>
              <p>
                From stock market fundamentals to technical analysis, strategy
                development, risk management, and trader psychology, SMART
                provides a structured learning path designed to help individuals
                make informed financial decisions.
              </p>
            </div>
          </div>

          <div className="training-program-grid">
            <div className="training-panel">
              <p className="eyebrow">Free Courses</p>
              <div className="training-stack">
                {freeCourses.map((course) => (
                  <article className="course-item" key={course.title}>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="training-panel">
              <p className="eyebrow">Paid Programs</p>
              <div className="training-stack">
                {paidPrograms.map((program) => (
                  <article className="course-item" key={program.title}>
                    <div className="course-title-row">
                      <h3>{program.title}</h3>
                      <span>{program.status}</span>
                    </div>
                    <p>{program.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="technical-program">
            <div className="technical-program-hero">
              <p className="eyebrow">Featured Program</p>
              <h2>SMART Technical Analysis Simplified</h2>
              <h3>Learn to read the market with a structured approach.</h3>
              <p>
                Technical analysis is not about memorizing chart patterns. It is
                about understanding price action, market structure, trends, risk,
                and decision-making.
              </p>
              <p>
                Our practical training program combines theory with real-market
                application to help participants build confidence and competence.
              </p>
            </div>

            <div className="program-benefits">
              <h3>Program Benefits</h3>
              <ul>
                {programBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>

            <div className="course-curriculum">
              <div>
                <p className="eyebrow">Course Curriculum</p>
                <h2>A 17-module roadmap for practical technical analysis.</h2>
              </div>
              <div className="module-grid">
                {courseModules.map(([title, description]) => (
                  <article className="module-card" key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {learningCards.map((card) => (
              <article
                className="learning-card"
                key={card.title}
              >
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <a href={card.href}>{card.action}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="resources" className="section resources-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="resources-hero">
            <div>
              <p className="eyebrow">Free Resource Library</p>
              <h2>Practical learning resources for your market journey.</h2>
            </div>
            <p>
              Access valuable educational resources designed to accelerate your
              learning journey, strengthen your financial discipline, and support
              practical stock market decision-making.
            </p>
          </div>

          <div className="resources-layout">
            <article className="resources-card">
              <h3>Resources Include</h3>
              <ul>
                {resourceItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <div className="tools-panel">
              <div>
                <p className="eyebrow">Free Tools</p>
                <h2>Calculators and planning tools for smarter preparation.</h2>
              </div>
              <div className="tool-grid">
                {toolGroups.map((group) => (
                  <article className="tool-card" key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>
                      {group.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section faq-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-4xl">
            <p className="eyebrow">FAQ</p>
            <h2>What We Offer</h2>
            <h3 className="mt-8">A Complete Roadmap from Beginner to Confident Trader</h3>
            <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
              Whether you're taking your first step into the stock market or
              looking to enhance your trading skills, our structured learning
              pathway helps you progress systematically, from understanding the
              fundamentals to developing professional-level analytical and
              decision-making skills.
            </p>
          </div>

          <div className="mt-12 grid gap-5">
            {trainingFramework.map((item) => (
              <article className="faq-card" key={item.level}>
                <div>
                  <h3>{item.level}</h3>
                  <p className="faq-summary">{item.summary}</p>
                  <p className="faq-label">Topics Covered:</p>
                  <ul>
                    {item.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
                <p className="faq-best">
                  <strong>Best For:</strong> {item.bestFor}
                </p>
              </article>
            ))}
          </div>

          <div className="faq-journey">
            <h3>Your SMART Learning Journey</h3>
            <p>Primary → Secondary → Intermediate → Graduate → Post Graduate</p>
            <p>
              Learn the Basics → Analyze the Market → Build Strategies →
              Evaluate Performance → Develop Discipline
            </p>
          </div>

          <div className="faq-cta">
            <div>
              <p className="eyebrow">Call to Action</p>
              <h2>Start Your Stock Market Learning Journey</h2>
              <p>Learn. Practice. Analyze. Improve.</p>
            </div>
            <ul>
              <li>Start Learning Today</li>
              <li>Explore Programs</li>
              <li>Apply Now</li>
            </ul>
          </div>

          <div className="faq-roadmap">
            <h2>Don't Know Where to Start? We've Built the Roadmap for You.</h2>
            <p>
              From stock-market fundamentals to technical analysis, strategy,
              risk management, performance evaluation, and trader mindset, follow
              a structured path designed to help you become a more knowledgeable
              and disciplined market participant.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="about-hero">
            <div>
              <p className="eyebrow">About SGV</p>
              <h2>Empowering Nepalese investors through education, awareness, and skill development.</h2>
            </div>
            <p>
              Smart Growth Ventures exists to help learners become informed,
              rational, and responsible market participants through practical
              tools, structured education, community support, and proven market
              techniques.
            </p>
          </div>

          <div className="about-grid">
            <article className="about-card">
              <h3>Our Vision</h3>
              <p>
                Our vision is to empower Nepalese investors and traders through
                education, awareness, and skill development, helping individuals
                achieve financial growth and independence.
              </p>
            </article>
            <article className="about-card">
              <h3>Our Mission</h3>
              <p>
                We aspire to reach and positively impact the millions of Nepalese
                connected to the capital market by providing high-quality
                education, practical tools, and proven market techniques.
              </p>
            </article>
            <article className="about-card about-motto">
              <h3>Motto</h3>
              <p>"Learn, Earn & Grow Together"</p>
            </article>
          </div>

          <div className="about-detail-block">
            <div>
              <p className="eyebrow">Our Core Values</p>
              <h2>What guides the SGV learning community.</h2>
            </div>
            <div className="about-list-grid">
              {[
                ["Continuous Learning", "Continuous learning is the foundation of smarter decisions, financial success, and long-term growth."],
                ["Continuous Positive Improvement", "Meaningful progress comes from continuously improving knowledge, skills, strategies, and actions."],
                ["Growth", "Growth happens when individuals and communities learn, contribute, and grow together."],
                ["WIN-WIN-WIN", "Sustainable success is created when students, partners, and the company all benefit and grow together."],
              ].map(([title, text]) => (
                <article className="about-mini" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="about-detail-block">
            <div>
              <p className="eyebrow">Our Objectives</p>
              <h2>Building awareness, skills, community, and outreach.</h2>
            </div>
            <div className="about-list-grid">
              {[
                ["Investor Awareness", "Promote financial literacy and market awareness through educational programs, events, and campaigns."],
                ["Skill Development", "Provide members with practical tools, strategies, and frameworks to analyze markets effectively."],
                ["Community Building", "Create a collaborative environment where investors and traders can learn, share experiences, and grow together."],
                ["Market Outreach", "Support NEPSE participants with the knowledge needed to make informed investment decisions."],
              ].map(([title, text]) => (
                <article className="about-mini" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="about-detail-block">
            <div>
              <p className="eyebrow">Activities & Initiatives</p>
              <h2>Practical programs for real market learning.</h2>
            </div>
            <div className="about-list-grid">
              {[
                ["Workshops & Seminars", "Interactive learning sessions focused on technical analysis, investment strategies, and trading psychology."],
                ["Webinars & Online Events", "Educational discussions covering IPOs, market trends, and practical trading techniques."],
                ["SMART 21-Day Challenge", "A structured learning experience designed to strengthen trading knowledge and market discipline."],
                ["Research & Market Analysis", "Regular market observations and educational guidance to help investors improve decision-making."],
              ].map(([title, text]) => (
                <article className="about-mini" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="about-split">
            <article>
              <h3>Our Achievements</h3>
              <ul>
                <li>Built a committed team of professionals, contributors, and volunteers united by a shared vision.</li>
                <li>Established vibrant learning communities across WhatsApp, Telegram, YouTube, and social media platforms.</li>
                <li>Delivered impactful educational programs, webinars, workshops, challenges, and market-focused initiatives.</li>
                <li>Built strategic collaborations with leading market-related organizations and platforms.</li>
                <li>Developed a growing nationwide network of traders, investors, and financial learners.</li>
              </ul>
            </article>
            <article>
              <h3>Our Future Goals</h3>
              <ul>
                <li>Reach, aware, and educate millions of Nepalese stock market participants.</li>
                <li>Develop a comprehensive ecosystem of financial education resources and learning tools.</li>
                <li>Establish SMART as Nepal's trusted platform for investor education and community development.</li>
                <li>Expand access to practical and affordable market education nationwide.</li>
              </ul>
            </article>
          </div>

          <div className="about-footer-note">
            <strong>Team Members</strong>
            <span>Video Tutorials (YouTube Link)</span>
          </div>
        </div>
      </section>

      <section id="services" className="section bg-[var(--soft)]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">Services</p>
            <h2>Built for investors, learners, and market professionals.</h2>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              The service structure follows SGV's core brand promise while
              avoiding unrealistic return claims or trading hype.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.title} className="service-card">
                <div className="service-index">0{index + 1}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact">Discuss this service</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="insights" className="section blog-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="insight-band blog-hero">
            <div>
              <p className="eyebrow">Blog & Insights</p>
              <h2>Stay informed with practical market education.</h2>
            </div>
            <p>
              Stay informed with educational articles, market insights,
              investment concepts, trading psychology lessons, and practical
              financial knowledge designed to support smarter decisions.
            </p>
          </div>

          <div className="blog-grid">
            {[
              ["Market Insights", "Educational observations on NEPSE movement, market structure, sector behavior, and practical decision-making."],
              ["Investment Concepts", "Simple explanations of investing basics, portfolio thinking, financial literacy, and long-term wealth-building principles."],
              ["Trading Psychology", "Lessons on discipline, patience, emotional control, risk awareness, and avoiding impulsive market decisions."],
              ["Technical Learning", "Practical articles about price action, candlesticks, support and resistance, indicators, and chart reading."],
            ].map(([title, text]) => (
              <article className="blog-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href="#resources">Read Insights</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="contact-hero">
            <div>
              <p className="eyebrow text-[var(--gold-light)]">Contact Us</p>
              <h2 className="text-white">Ready to begin your financial growth journey?</h2>
            </div>
            <p>
              We'd love to hear from you. Whether you have questions about our
              programs, need support, want to collaborate, or are interested in
              learning more about investing and financial education, our team is
              here to help.
            </p>
          </div>

          <div className="contact-layout">
            <div className="contact-info-stack">
              <article className="contact-info-card">
                <h3>Get in Touch</h3>
                <div className="contact-detail">
                  <span className="contact-symbol">📍</span>
                  <div>
                    <strong>Office Address</strong>
                    <p>SMART Growth Ventures Pvt. Ltd.</p>
                    <p>Jarankhu, Ward No. 2</p>
                    <p>Tarakeshwor Metropolitan City</p>
                    <p>Kathmandu, Bagmati Province, Nepal</p>
                  </div>
                </div>
                <div className="contact-link-list">
                  <a href="tel:+9779768785237">Phone: +977 9768785237</a>
                  <a href="mailto:smartgrowthventures.np@gmail.com">
                    Email: smartgrowthventures.np@gmail.com
                  </a>
                  <a href="https://www.sgv.com.np" target="_blank" rel="noreferrer">
                    Website: www.sgv.com.np
                  </a>
                  <a href="https://www.smartcommunitynepal.com" target="_blank" rel="noreferrer">
                    Community Website: www.smartcommunitynepal.com
                  </a>
                </div>
              </article>

              <article className="contact-info-card">
                <h3>Connect With Us</h3>
                <p>
                  Stay connected and receive the latest updates, educational
                  content, market insights, and event announcements.
                </p>
                <div className="social-grid">
                  <a className="social-facebook" href="https://www.facebook.com/smartnepse/" target="_blank" rel="noreferrer">
                    <span>f</span> Facebook
                  </a>
                  <a className="social-youtube" href="https://www.youtube.com/@smartnepse" target="_blank" rel="noreferrer">
                    <span>YT</span> YouTube
                  </a>
                  <span className="social-disabled social-linkedin"><span>in</span> LinkedIn link to be added</span>
                  <span className="social-disabled social-instagram"><span>IG</span> Instagram link to be added</span>
                  <a className="social-telegram" href="https://t.me/smartnepse" target="_blank" rel="noreferrer">
                    <span>TG</span> Telegram
                  </a>
                  <a className="social-tiktok" href="https://www.tiktok.com/@smartnepse" target="_blank" rel="noreferrer">
                    <span>TT</span> TikTok
                  </a>
                  <span className="social-disabled social-whatsapp"><span>WA</span> WhatsApp Community link to be added</span>
                </div>
              </article>

              <article className="contact-info-card">
                <h3>Why Contact SMART?</h3>
                <ul className="contact-check-list">
                  <li>Learn about our financial education programs</li>
                  <li>Get information about investing and trading courses</li>
                  <li>Explore partnership and collaboration opportunities</li>
                  <li>Access community support and resources</li>
                  <li>Inquire about events, workshops, and webinars</li>
                  <li>Receive answers to your questions and feedback</li>
                </ul>
              </article>

              <article className="contact-info-card commitment-card">
                <h3>Our Commitment</h3>
                <p>
                  We are committed to empowering individuals through financial
                  education, smart investing, and community-driven growth.
                </p>
                <p>
                  Our mission is to help people become more informed, confident,
                  and responsible participants in Nepal's capital market.
                </p>
                <p className="commitment-line">Learn. Earn. Grow Together.</p>
                <p>Contact us today or enroll in a program.</p>
              </article>
            </div>

            <form className="contact-card">
              <p className="eyebrow text-[var(--gold-light)]">Contact / Book a Course</p>
              <label>
                Full Name
                <input placeholder="Your full name" />
              </label>
              <label>
                Email
                <input placeholder="you@example.com" type="email" />
              </label>
              <label>
                Phone Number
                <input placeholder="+977 ..." type="tel" />
              </label>
              <label>
                Select Course
                <select defaultValue="SMART Technical Analysis Simplified">
                  <option>SMART Technical Analysis Simplified</option>
                  <option>Financial Literacy</option>
                  <option>Candlestick Basics</option>
                  <option>Risk Management Program</option>
                  <option>General Inquiry</option>
                </select>
              </label>
              <label>
                Preferred Date
                <input type="date" />
              </label>
              <label>
                Payment Information
                <input placeholder="Payment method or question" />
              </label>
              <label>
                Message
                <textarea placeholder="Tell us how we can help" rows={4} />
              </label>
              <button type="button" className="button-primary button-large w-full">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
