// Stand-in content for preview builds only, until the Career Agent app's
// functions are connected. Copied word for word from the Career lane's
// approved digital resume (12 Dec 2026). Production never serves this.
import type { ResumeLink } from "./resumeTypes";

export const SAMPLE_LINK: ResumeLink = {
  slug: "preview-test",
  label: "Preview test",
  lens: "leadership",
  greeting: "Preview test",
  content: {
    stats: [
      { number: "15%", label: "higher win rate on $250K+ deals for 300 to 400 sellers" },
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
        company: "Office Depot Business (formerly ODP Business Solutions)",
        line: "A dedicated AI role the business created because of the AI strategy and adoption work I led from 2023. Ran intake and business cases for AI ideas, managed AI vendor partnerships in the US and Canada, and scaled the tools that lifted win rate 15% on $250K+ deals.",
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
      { name: "VoiceReason.AI", url: "https://voicereason.ai", line: "Practice real phone calls with an AI voice that sounds like a real person, then an AI coach joins the call. For sales teams and job seekers." },
      { name: "NameCalled360", url: "https://namecalled360.com", line: "A done-for-you service that helps local businesses get found on Google Maps, reviews and AI answers." },
      { name: "ShoulderOwl", url: "https://shoulderowl.com", line: "An AI assistant that listens to calls and meetings and coaches you in real time. In beta and in use." },
      { name: "ProveMastery.AI", url: "https://provemastery.ai", line: "A learning platform that proves people can apply what they learned, with a verifiable mastery report." },
      { name: "LoudPorch", url: "https://loudporch.com", line: "A browser studio for live interviews, panels and podcasts, with full-quality recording for every guest." },
    ],
    contact: {
      phone: "405-609-7321",
      email: "cwright@pyrigen.com",
      linkedin: "https://www.linkedin.com/in/cleven-wright",
    },
    location: "Little Elm, Texas (Dallas-Fort Worth)",
    lenses: {
      leadership: {
        kick: "Executive overview",
        role: "Leader who turns new technology into results people can measure",
        value: "25+ years at Office Depot and Office Depot Business, from the sales floor to leading B2B AI strategy, and now founder of an AI product studio.",
        heading: "How I lead",
        summary: [
          "I started in sales and spent my career on one question: what actually helps people perform better, and how do you get a whole organization to do it.",
          "At Office Depot Business I led the B2B AI strategy, got the business aligned behind it, and my team carried it into every region. The result was a 15% higher win rate on large deals and a dedicated AI role created for me. Today I run Pyrigen, where I build AI products hands-on.",
        ],
        focus: ["Transformation and change", "AI strategy and adoption", "Sales performance", "Training and enablement", "Cross-functional leadership"],
        results: [
          { title: "15% higher win rate on $250K+ deals", text: "For 300 to 400 sales associates and sales leaders, with more large deals won and more revenue, by scaling AI agents and automations that gave sellers smarter pricing and offers." },
          { title: "About 1,100 to 1,500 people adopted new AI tools", text: "A full-business rollout, not a pilot. I led the strategy, adoption plan, training and change management behind it." },
          { title: "Complex custom quotes: a week down to same day", text: "Automations and an AI agent replaced back-office hand-offs, so our quote reached the customer first and set the bar." },
          { title: "Responsible AI at every launch", text: "Every customer service AI and sales AI deployment went live only after legal and compliance sign-off." },
        ],
        close: "I would value a conversation about where I can help your business or someone in your network. Thank you for taking the time to look.",
      },
      innovation: {
        kick: "AI and innovation leadership",
        role: "Leader who takes AI ideas from intake to a clear scale or stop decision",
        value: "Built and ran the path from AI idea to business value for Office Depot Business, then scaled the winners into a 15% higher win rate on $250K+ deals.",
        heading: "From idea to scaled value",
        summary: [
          "I ran the intake for AI ideas: teams brought opportunities, I scored and ranked them, built business cases with ROI and took recommendations to executives on which to scale, change or stop.",
          "Every launch was governed with legal and compliance before go-live, and every winner was adopted at scale, not left as a pilot.",
        ],
        focus: ["Innovation intake and portfolio", "Business cases and ROI", "Scale, stop or iterate", "Responsible AI governance", "Vendor partnerships"],
        results: [
          { title: "Disciplined intake and stop decisions", text: "Scored and ranked AI ideas, built ROI business cases for executives, and stopped an idea when the ROI did not hold up." },
          { title: "15% higher win rate on $250K+ deals", text: "For 300 to 400 sales associates and sales leaders, with more large deals won and more revenue, by scaling AI agents and automations that gave sellers smarter pricing and offers." },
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
          { title: "15% higher win rate on $250K+ deals", text: "For 300 to 400 sales associates and sales leaders, with more large deals won and more revenue, by scaling AI agents and automations that gave sellers smarter pricing and offers." },
        ],
        close: "I would love to talk about building enablement that moves performance, not just completion rates.",
      },
      sales: {
        kick: "Sales performance leadership",
        role: "Leader who helps sellers win more of the deals that matter",
        value: "Started in sales, then spent years building how a national B2B sales team sells, and helped lift win rate 15% on $250K+ deals for 300 to 400 sellers.",
        heading: "Built for the sales floor",
        summary: [
          "I know the work firsthand: discovery, objection handling, negotiation and closing. I spent my career making that work repeatable for whole teams through methodology, coaching and the right tools.",
          "My most recent work gave sellers faster, smarter pricing and offers tied to each customer's goals, so they reached customers first with the better answer.",
        ],
        focus: ["Sales methodology", "Coaching and leader development", "Win rate and large deals", "Sales tools and AI", "Sales kickoffs"],
        results: [
          { title: "15% higher win rate on $250K+ deals", text: "For 300 to 400 sales associates and sales leaders, with more large deals won and more revenue, by scaling AI agents and automations that gave sellers smarter pricing and offers." },
          { title: "Complex custom quotes: a week down to same day", text: "Automations and an AI agent replaced back-office hand-offs, so our quote reached the customer first and set the bar." },
          { title: "One way of selling in every region", text: "Wrote new sales methodologies, developed managers to coach them and built support content for reps." },
          { title: "Sales kickoff for about 100 to 200 leaders", text: "Led the training design for directors and above, partnered with executives to facilitate it, then ran regional training events." },
        ],
        close: "I would love to talk about helping a sales organization win more of the deals that matter.",
      },
    },
  },
};
