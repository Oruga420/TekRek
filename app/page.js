import DownloadPdfButton from "../components/DownloadPdfButton";
import WebGLBackdrop from "../components/WebGLBackdrop";

const resume = {
  name: "Alejandro De La Mora",
  role: "Staff-level AI Solutions Architect and Software Engineer",
  summary:
    "Staff-level AI Solutions Architect and Software Engineer with over a decade of experience in distributed systems and automation. Specializes in building production-grade GenAI features, Agentic architectures, and RAG pipelines. Proven success in high-growth environments, saving companies over $1M and 20,000+ man-hours through AI implementation. Expert in driving AI adoption (47% to 97% at Assent) and leading engineering best practices across GCP, AWS, Vercel, and Salesforce ecosystems.",
  contact: {
    email: "alex@seshwithfriends.org",
    phone: "+1 437 243 3693",
    linkedin: "https://www.linkedin.com/in/amorac/",
    website: "https://www.eloruga.com/about/index.html",
    github: "https://github.com/Oruga420",
  },
  skills: [
    {
      label: "AI & ML",
      items: [
        "LLMs (OpenAI, Anthropic, Gemini)",
        "RAG Pipelines",
        "Agentic Workflows",
        "LangChain",
        "Vector Databases",
        "MCP Tools",
        "Prompt Engineering",
      ],
    },
    {
      label: "Development",
      items: [
        "Python",
        "Next.js",
        "Node.js",
        "REST APIs",
        "Salesforce Development (Apex/LWC)",
      ],
    },
    {
      label: "Cloud & DevOps",
      items: [
        "Google Cloud Platform (GCP)",
        "AWS",
        "Vercel",
        "CI/CD pipelines",
        "AI Observability",
      ],
    },
    {
      label: "Methodologies",
      items: [
        "Agile/Scrum",
        "QA Engineering",
        "Project Management (PMP background)",
      ],
    },
  ],
  experience: [
    {
      company: "Assent",
      role: "AI Solutions Architect",
      dates: "Feb 2025 - Present",
      bullets: [
        'Designed and deployed a scalable GenAI stack using LLMs (OpenAI, Anthropic, Gemini) with live RAG and agentic workflows, directly addressing the "production-ready" requirement for regulated compliance data.',
        "Impact: Saved the company over 20,000 man-hours and $1 million in operational costs within one year by replacing manual tasks with Agentic Workflows and MCP tools.",
        "Increased internal AI adoption from 47% to 97% by implementing evaluation pipelines, governance, and user-friendly internal tools.",
        "Built custom MCP servers to expose internal data safely to AI agents, ensuring security and auditability in a distributed system architecture.",
      ],
    },
    {
      company: "Sesh | Ai Solutions",
      role: "AI Solutions Architect",
      dates: "Nov 2021 - Present",
      bullets: [
        "Architected over 120 GenAI applications and 90+ chatbots currently in production across 30+ clients, utilizing Python and Next.js frameworks.",
        "Specialized in translating business concepts into technical AI implementations, ensuring high reliability and performance for end-users.",
        "Lead a technical community of 100+ members, providing mentorship, tutorials, and open office hours on AI best practices and emerging technologies.",
      ],
    },
    {
      company: "Online Business Systems",
      role: "Salesforce Consultant",
      dates: "Jun 2024 - Nov 2024",
      bullets: [
        "Implemented Salesforce Agentforce and Agentic AI features, defining prompt engineering strategies and action layers for enterprise clients.",
        "Ensured seamless integration of AI assistants into existing data models and workflows, prioritizing data security and user experience.",
      ],
    },
    {
      company: "Globalization Partners",
      role: "Salesforce Manager & AI Lead",
      dates: "Nov 2018 - Nov 2023",
      bullets: [
        "Evolved from Administrator to Manager to AI Lead, managing a complex distributed system with 1,000+ users.",
        'Pioneered the company\'s first GenAI initiatives, building the internal "GIA" chatbot and implementing AI-driven workflows for Jira ticket automation.',
        "Established best practices for data handling and security within the Salesforce ecosystem, laying the groundwork for future AI scalability.",
      ],
    },
    {
      company: "Amstar DMC",
      role: "Project Manager",
      dates: "May 2016 - Nov 2018",
      bullets: [
        "Managed complex web integration projects and APIs for booking engines, handling budgets up to $700k and teams of 18.",
      ],
    },
    {
      company: "HCL Technologies",
      role: "QA/PMP",
      dates: "Aug 2013 - May 2016",
      bullets: [
        "Led offshore QA teams and established rigorous testing frameworks, a foundation that now informs my approach to AI evaluation and reliability.",
      ],
    },
    {
      company: "Latinas in Tech; Somos Latinos in Tech Ottawa",
      role: "AI Educator & Speaker",
      dates: "",
      bullets: [
        'Frequent speaker for "Latinas in Tech" and "Somos Latinos in Tech Ottawa", driving diversity and technical upskilling in the AI space.',
      ],
    },
    {
      company: "AI community",
      role: "Open Source",
      dates: "",
      bullets: [
        "Active contributor to the AI community with public repositories demonstrating RAG patterns and workflow automations.",
      ],
    },
  ],
  education: [
    {
      degree: "Ingenieria en Sistemas (Systems Engineering)",
      school: "Universidad Marista de MAcrida",
      year: "2007",
    },
  ],
};

export default function Home() {
  return (
    <main id="resume" className="page">
      <section className="hero">
        <div className="hero-left">
          <div className="hero-backdrop" aria-hidden="true">
            <WebGLBackdrop />
          </div>
          <p className="role">{resume.role}</p>
          <h1 className="name">{resume.name}</h1>
          <p className="summary">{resume.summary}</p>
        </div>
        <aside className="contact-card">
          <div className="contact-title">Contact</div>
          <ul className="contact-list">
            <li>
              <span className="contact-label">Phone</span>
              <a href={`tel:${resume.contact.phone}`} className="contact-link">
                {resume.contact.phone}
              </a>
            </li>
            <li>
              <span className="contact-label">Email</span>
              <a
                href={`mailto:${resume.contact.email}`}
                className="contact-link"
              >
                {resume.contact.email}
              </a>
            </li>
            <li>
              <span className="contact-label">LinkedIn</span>
              <a
                href={resume.contact.linkedin}
                className="contact-link"
                target="_blank"
                rel="noreferrer"
              >
                {resume.contact.linkedin}
              </a>
            </li>
            <li>
              <span className="contact-label">Website</span>
              <a
                href={resume.contact.website}
                className="contact-link"
                target="_blank"
                rel="noreferrer"
              >
                {resume.contact.website}
              </a>
            </li>
            <li>
              <span className="contact-label">GitHub</span>
              <a
                href={resume.contact.github}
                className="contact-link"
                target="_blank"
                rel="noreferrer"
              >
                {resume.contact.github}
              </a>
            </li>
          </ul>
          <DownloadPdfButton targetId="resume" />
        </aside>
      </section>

      <section className="section">
        <div className="section-title">Areas of Expertise</div>
        <div className="skills">
          {resume.skills.map((group) => (
            <div key={group.label} className="skill-group">
              <div className="skill-label">{group.label}</div>
              <div className="chip-list">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-title">Work Experience</div>
        <div className="work-list">
          {resume.experience.map((job) => (
            <article key={`${job.company}-${job.role}`} className="job">
              <div className="job-header">
                <div>
                  <div className="job-title">{job.role}</div>
                  <div className="job-company">{job.company}</div>
                </div>
                {job.dates ? <div className="job-dates">{job.dates}</div> : null}
              </div>
              <ul className="job-bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-title">Education</div>
        <div className="education">
          {resume.education.map((item) => (
            <div key={item.degree} className="edu-item">
              <div className="edu-degree">{item.degree}</div>
              <div className="edu-school">{item.school}</div>
              <div className="edu-year">{item.year}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
