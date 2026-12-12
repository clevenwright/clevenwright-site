// Stand-in content for preview builds only, until the Career Agent app's
// functions are connected. Copied word for word from the Career lane's
// approved digital resume (12 Dec 2026, updated 13:06 CT: new wording and logos). Production never serves this.
import type { ResumeLink } from "./resumeTypes";

export const SAMPLE_LINK: ResumeLink = {
  slug: "preview-test-d9968df4",
  label: "Preview test",
  lens: "leadership",
  greeting: null,
  content: {
    stats: [
      { number: "5", label: "AI products built from the ground up at Pyrigen" },
      { number: "1,100+", label: "people adopted new AI tools, about 1,100 to 1,500 in a full-business rollout" },
      { number: "Week to same day", label: "for complex custom quotes" },
      { number: "25+ years", label: "at Office Depot and Office Depot Business" },
    ],
    career: [
      {
        years: "2026 to now",
        role: "Founder and CEO",
        company: "Pyrigen Incorporated, Texas",
        line: "AI product studio: a founder-led team that partners with agentic AI, where people set the direction, own the decisions and approve every release. I built it to know firsthand what AI can really do.",
      },
      {
        years: "2025 to 2026",
        role: "Senior AI Business Solutions Product Manager",
        company: "Office Depot Business",
        line: "AI strategy lead for the B2B organization: had the privilege of partnering with the executive leadership team on AI priorities and adoption from 2023. Ran intake and business cases for AI ideas, managed AI vendor partnerships in the US and Canada, and scaled the AI tools sellers used on $250K+ deals.",
      },
      {
        years: "2022 to 2025",
        role: "Senior Manager, Training Development",
        company: "Office Depot Business",
        line: "Led sales training and enablement for a national B2B sales organization with a team of regional training managers and a content developer. Built the B2B AI strategy with IT and business leaders starting in 2023, certified about 300 to 500 sales associates plus their leaders, and led the training design for a sales kickoff for about 100 to 200 leaders, directors and above.",
      },
      {
        years: "2020 to 2022",
        role: "Senior Training Manager",
        company: "Office Depot",
        line: "Led onboarding and ongoing enablement that kept people growing long after day one.",
      },
      {
        years: "Earlier",
        role: "Business Learning Advisor, Regional and National Sales Trainer, Sales",
        company: "Office Depot",
        line: "Started in sales, then built national sales onboarding, playbooks and toolkits, and coached associates and managers to adopt enterprise programs.",
      },
    ],
    credential: "Microsoft Applied Skills: Create agents in Microsoft Copilot Studio (2026)",
    products: [
      { name: "VoiceReason.AI", url: "https://voicereason.ai", line: "Practice real phone calls with an AI voice that sounds like a real person, then an AI coach joins the call. For sales teams and job seekers.", accent: "#9b7bff", tile: "#0b0b12", logo_svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"8 8 48 48\"><defs><radialGradient id=\"lgVr\" cx=\"35%\" cy=\"30%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#8a63ff\"/><stop offset=\".6\" stop-color=\"#5a2cf0\"/><stop offset=\"1\" stop-color=\"#3d1fb0\"/></radialGradient></defs><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"url(#lgVr)\"/><polyline points=\"17,32 21,29 24,24 28,41 32,19 36,45 40,26 44,34 47,32\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>" },
      { name: "NameCalled360", url: "https://namecalled360.com", line: "A done-for-you service that helps local businesses get found on Google Maps, reviews and AI answers.", accent: "#0F8B7E", tile: "#ffffff", logo_svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><circle cx=\"20\" cy=\"20\" r=\"15.5\" fill=\"none\" stroke=\"#14213a\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-dasharray=\"84 13.4\" transform=\"rotate(118 20 20)\"/><circle cx=\"20\" cy=\"20\" r=\"5\" fill=\"#0F8B7E\"/><circle cx=\"30.6\" cy=\"9.4\" r=\"3.1\" fill=\"#E8A33A\"/></svg>" },
      { name: "ShoulderOwl", url: "https://shoulderowl.com", line: "An AI assistant that listens to calls and meetings and coaches you in real time. In beta and in use.", accent: "#2997ff", tile: "#1c1c1e", logo_svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 3 64 50\"><defs><linearGradient id=\"lgSo\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3b8cff\"/><stop offset=\"1\" stop-color=\"#0057c2\"/></linearGradient></defs><path d=\"M11 26a7 7 0 0 0 0 10\" fill=\"none\" stroke=\"#ffb020\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M6 22a13 13 0 0 0 0 18\" fill=\"none\" stroke=\"#ffb020\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M1 18a19 19 0 0 0 0 26\" fill=\"none\" stroke=\"#ffb020\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M19 12l7 5c3-1.4 6.5-2 10-2s7 .6 10 2l7-5v19c0 9-7.5 15-17 15s-17-6-17-15z\" fill=\"url(#lgSo)\"/><circle cx=\"29\" cy=\"28\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"43\" cy=\"28\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"27.6\" cy=\"28.6\" r=\"3\" fill=\"#0b0b10\"/><circle cx=\"41.6\" cy=\"28.6\" r=\"3\" fill=\"#0b0b10\"/><path d=\"M36 32.5l2.8 3.2-2.8 2.8-2.8-2.8z\" fill=\"#ffb020\"/></svg>" },
      { name: "ProveMastery.AI", url: "https://provemastery.ai", line: "A learning platform that proves people can apply what they learned, with a verifiable mastery report.", accent: "#10b981", tile: "#ffffff", logo_svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><defs><linearGradient id=\"lgPm\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#10b981\"/><stop offset=\"1\" stop-color=\"#047857\"/></linearGradient></defs><polygon points=\"32,4 56,18 56,46 32,60 8,46 8,18\" fill=\"url(#lgPm)\"/><path d=\"M21 33l7 7 15-16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>" },
      { name: "LoudPorch", url: "https://loudporch.com", line: "A browser studio for live interviews, panels and podcasts, with full-quality recording for every guest.", accent: "#ff7a1a", tile: "#090a0e", logo_svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><defs><linearGradient id=\"lgLp\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff7a1a\"/><stop offset=\"1\" stop-color=\"#7c5cff\"/></linearGradient></defs><rect width=\"128\" height=\"128\" rx=\"30\" fill=\"url(#lgLp)\"/><g fill=\"#fff\"><circle cx=\"64\" cy=\"52\" r=\"11\"/><path d=\"M44 88a20 20 0 0 1 40 0v2a4 4 0 0 1-4 4H48a4 4 0 0 1-4-4z\"/></g><g fill=\"none\" stroke=\"#fff\" stroke-width=\"7\" stroke-linecap=\"round\"><path d=\"M90 44a30 30 0 0 1 0 40\"/><path d=\"M38 44a30 30 0 0 0 0 40\"/><path d=\"M104 32a48 48 0 0 1 0 64\" opacity=\".55\"/><path d=\"M24 32a48 48 0 0 0 0 64\" opacity=\".55\"/></g></svg>" },
    ],
    studio: { name: "Pyrigen", logo_svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"lgPyL\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2e5081\"/><stop offset=\"1\" stop-color=\"#14294a\"/></linearGradient><linearGradient id=\"lgPyR\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1d3a5f\"/><stop offset=\"1\" stop-color=\"#0b1c33\"/></linearGradient></defs><polygon points=\"50,5 74.5,60 50,93\" fill=\"url(#lgPyR)\"/><polygon points=\"50,5 50,93 25.5,60\" fill=\"url(#lgPyL)\"/><line x1=\"50\" y1=\"5\" x2=\"50\" y2=\"93\" stroke=\"#c6a44a\" stroke-width=\"1.6\"/></svg>" },
    contact: {
      phone: "469-409-6061",
      email: "cwright@pyrigen.com",
      linkedin: "https://www.linkedin.com/in/cleven-wright",
    },
    location: "Little Elm, Texas (Dallas-Fort Worth)",
    lenses: {
      leadership: {
        kick: "Executive overview",
        role: "Leader who turns new technology into results people can measure",
        value: "25+ years at Office Depot and Office Depot Business, from the sales floor to AI strategy lead for the B2B organization, and now founder of an AI product studio.",
        heading: "How I lead",
        summary: [
          "I started in sales and spent my career on one question: what actually helps people perform better, and how do you get a whole organization to do it.",
          "Across the B2B organization at Office Depot Business, I proposed AI priorities, partnered with executives to decide where to focus, and drove adoption of what we chose. My team carried it into every region. I had the privilege of working with the executive leadership team to shape how the business used AI. Today I run Pyrigen, where I build AI products hands-on.",
        ],
        focus: ["Transformation and change", "AI strategy and adoption", "Sales performance", "Training and enablement", "Cross-functional leadership"],
        results: [
          { title: "Faster, smarter pricing on $250K+ deals", text: "Scaled AI agents and automations that gave 300 to 400 sales associates and sales leaders smarter pricing and offers tied to each customer's goals, helping them win more large deals." },
          { title: "About 1,100 to 1,500 people adopted new AI tools", text: "A full-business rollout, not a pilot. I led the strategy, adoption plan, training and change management behind it." },
          { title: "Complex custom quotes: a week down to same day", text: "Automations and an AI agent replaced back-office hand-offs, so our quote reached the customer first and set the bar." },
          { title: "Responsible AI at every launch", text: "Every customer service AI and sales AI deployment went live only after legal and compliance sign-off." },
        ],
        close: "I would value a conversation about where I can help your business or someone in your network. Thank you for taking the time to look.",
      },
      innovation: {
        kick: "AI and innovation leadership",
        role: "Leader who takes AI ideas from intake to a clear scale or stop decision",
        value: "Built and ran the path from AI idea to business value for Office Depot Business, from intake and ROI business cases to a clear scale or stop call and adoption across the business.",
        heading: "From idea to scaled value",
        summary: [
          "I ran the intake for AI ideas: teams brought opportunities, I scored and ranked them, built business cases with ROI and took recommendations to executives on which to scale, change or stop.",
          "Every launch was governed with legal and compliance before go-live, and every winner was adopted at scale, not left as a pilot.",
        ],
        focus: ["Innovation intake and portfolio", "Business cases and ROI", "Scale, stop or iterate", "Responsible AI governance", "Vendor partnerships"],
        results: [
          { title: "Disciplined intake and stop decisions", text: "Scored and ranked AI ideas, built ROI business cases for executives, and stopped an idea when the ROI did not hold up." },
          { title: "Faster, smarter pricing on $250K+ deals", text: "Scaled AI agents and automations that gave 300 to 400 sales associates and sales leaders smarter pricing and offers tied to each customer's goals, helping them win more large deals." },
          { title: "AI vendor partnerships in the US and Canada", text: "Evaluated and helped select vendors for customer service AI and AI outbound calling, then ran the weekly reviews and reported results." },
          { title: "Responsible AI at every launch", text: "Every customer service AI and sales AI deployment went live only after legal and compliance sign-off." },
        ],
        close: "I would love to talk about building an innovation function that turns AI into measurable results.",
      },
      enablement: {
        kick: "Training and enablement leadership",
        role: "Leader who builds the training and enablement that changes how people work",
        value: "Led sales training and enablement for a national B2B sales organization, and led the change management that brought about 1,100 to 1,500 people onto new AI tools.",
        heading: "Enablement that sticks",
        summary: [
          "I led a team of regional training managers and a content developer, each supporting a region's sales leaders and their teams, and partnered with executives to set development direction.",
          "I build programs leaders can coach to: certification, methodologies, onboarding and ongoing upskilling, so new skills hold long after the launch.",
        ],
        focus: ["Sales training", "Onboarding and upskilling", "Leader certification", "Change management", "Kickoffs and events"],
        results: [
          { title: "Certified about 300 to 500 sellers and their leaders", text: "Leaders were certified on the content and on how to coach it and drive adoption across every region." },
          { title: "About 1,100 to 1,500 people adopted new AI tools", text: "A full-business rollout, not a pilot. I led the strategy, adoption plan, training and change management behind it." },
          { title: "Sales kickoff for about 100 to 200 leaders", text: "Led the training design for directors and above, partnered with executives to facilitate it, then ran regional training events." },
          { title: "Faster, smarter pricing on $250K+ deals", text: "Scaled AI agents and automations that gave 300 to 400 sales associates and sales leaders smarter pricing and offers tied to each customer's goals, helping them win more large deals." },
        ],
        close: "I would love to talk about building enablement that moves performance, not just completion rates.",
      },
      sales: {
        kick: "Sales performance leadership",
        role: "Leader who helps sellers win more of the deals that matter",
        value: "Started in sales, then spent years building how a national B2B sales team sells, and scaled AI tools that gave 300 to 400 sellers faster, smarter pricing on $250K+ deals.",
        heading: "Built for the sales floor",
        summary: [
          "I know the work firsthand: discovery, objection handling, negotiation and closing. I spent my career making that work repeatable for whole teams through methodology, coaching and the right tools.",
          "My most recent work gave sellers faster, smarter pricing and offers tied to each customer's goals, so they reached customers first with the better answer.",
        ],
        focus: ["Sales methodology", "Coaching and leader development", "Win rate and large deals", "Sales tools and AI", "Sales kickoffs"],
        results: [
          { title: "Faster, smarter pricing on $250K+ deals", text: "Scaled AI agents and automations that gave 300 to 400 sales associates and sales leaders smarter pricing and offers tied to each customer's goals, helping them win more large deals." },
          { title: "Complex custom quotes: a week down to same day", text: "Automations and an AI agent replaced back-office hand-offs, so our quote reached the customer first and set the bar." },
          { title: "One way of selling in every region", text: "Wrote new sales methodologies, developed managers to coach them and built support content for reps." },
          { title: "Sales kickoff for about 100 to 200 leaders", text: "Led the training design for directors and above, partnered with executives to facilitate it, then ran regional training events." },
        ],
        close: "I would love to talk about helping a sales organization win more of the deals that matter.",
      },
    },
  },
};
