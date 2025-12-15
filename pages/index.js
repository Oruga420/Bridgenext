import Head from "next/head";
import { useState } from "react";
import GlowyCanvas from "../components/GlowyCanvas";
import styles from "../styles/Home.module.css";

const resume = {
  name: "Alejandro De La Mora",
  role: "AI Solutions Architect",
  summary:
    "AI Solutions Architect and GenAI Engineer with over 10 years of experience in software delivery, cloud architecture, and automation. Expert in designing and maintaining sophisticated NLP and Generative AI applications using Python, RAG pipelines, and Agentic Workflows. I have architected over 120 productive GenAI applications and 90+ chatbots, driving over $1M in savings and increasing AI adoption from 47% to 97% at Assent. Proficient in GCP, AWS, Vercel, and containerized deployments, I bridge the gap between complex AI models and scalable, user-centric business solutions.",
  contact: [
    { label: "Phone", value: "+1 437 243 3693", href: "tel:+14372433693" },
    { label: "Email", value: "alex@seshwithfriends.org", href: "mailto:alex@seshwithfriends.org" },
    { label: "LinkedIn", value: "linkedin.com/in/amorac", href: "https://www.linkedin.com/in/amorac/" },
    { label: "Website", value: "eloruga.com", href: "http://www.eloruga.com" },
    { label: "GitHub", value: "github.com/Oruga420", href: "https://github.com/Oruga420" },
  ],
  expertise: [
    "GenAI & NLP",
    "Agentic Workflows",
    "RAG Pipelines",
    "Vector Databases",
    "OpenAI / Anthropic / Gemini",
    "Python & FastAPI",
    "Next.js",
    "Docker",
    "GCP",
    "AWS",
    "Vercel",
    "Salesforce (Agentforce)",
    "Zapier",
    "MCP Servers",
    "CI/CD & QA",
    "Agile & Scrum",
    "Architectural Design for Scalability",
  ],
  experience: [
    {
      title: "AI Solutions Architect",
      company: "Assent",
      period: "Feb 2025 - Present",
      bullets: [
        "Architected and deployed sophisticated GenAI systems utilizing live RAG connections and custom MCP servers to expose data safely within a regulated compliance platform.",
        "Saved the company over 20,000 man-hours in a single year by replacing repetitive tasks with Agentic Workflows and GenAI automations.",
        "Increased internal AI tool adoption from 47% to 97% by building intuitive tools and fostering a culture of proficiency.",
        "Managed integrations across Salesforce, internal apps, and cloud infrastructure (GCP/AWS/Vercel) ensuring strict security and auditability.",
      ],
    },
    {
      title: "AI Solutions Architect",
      company: "Sesh | Ai Solutions",
      period: "Nov 2021 - Present",
      bullets: [
        "Designed the architecture for over 120 GenAI applications currently in production across 30+ clients, including 90+ custom chatbots.",
        "Lead a community of 100+ members, delivering regular webinars and tutorials for organizations like Latinas in Tech and Somos Latinos in Tech Ottawa.",
        "Built and deployed AI-ready websites using Next.js and Vercel, integrating backend automation for seamless data flow and lead management.",
        "Provided expert guidance on LLM integration and workflow automation, saving small businesses thousands in operational costs.",
      ],
    },
    {
      title: "Salesforce Consultant",
      company: "Online Business Systems",
      period: "Jun 2024 - Nov 2024",
      bullets: [
        "Configured and deployed AI assistants (Copilots), defining prompts and actions to streamline sales and service workflows.",
        "Managed end-to-end setups for Marketing Cloud Account Engagement, ensuring alignment between marketing automation and CRM data.",
        "Established reusable patterns for AI and automation configurations to ensure scalability and ease of maintenance for clients.",
      ],
    },
    {
      title: "Salesforce Manager",
      company: "Globalization Partners",
      period: "Nov 2018 - Nov 2023",
      bullets: [
        "Managed a complex Salesforce environment with 1,000+ licenses, integrating early GenAI capabilities to support business scaling.",
        "Built \"GIA,\" an internal chatbot, and implemented GenAI-powered workflows for Jira ticket handling and code assistance.",
        "Established data models and security protocols to support rapid growth and global expansion.",
      ],
    },
  ],
  education: [
    {
      degree: "Ingenieria en Sistemas (Systems Engineering)",
      school: "Universidad Marista de MAcrida",
      period: "2004 - 2007",
    },
  ],
};

export default function Home() {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const { default: html2canvas } = await import("html2canvas");
      const { jsPDF } = await import("jspdf");

      const resumeSection = document.getElementById("resume-page");
      if (!resumeSection) return;

      const canvas = await html2canvas(resumeSection, {
        scale: 1.6,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.82);
      const pdf = new jsPDF("p", "pt", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * pageWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
        heightLeft -= pageHeight;
      }

      const safeName = resume.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      pdf.save(`${safeName || "resume"}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <Head>
        <title>{resume.name} | {resume.role}</title>
        <meta name="description" content="Resume site for Alejandro De La Mora" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page} id="resume-page">
        <div className={styles.effectLayer}>
          <GlowyCanvas className={styles.glow} />
          <div className={styles.dots} />
          <div className={styles.swoop} />
        </div>

        <div className={styles.content}>
          <header className={styles.hero}>
            <div className={styles.titleCol}>
            <div className={styles.titleRow}>
              <span className={styles.orb} />
              <div>
                <h1 className={styles.name}>{resume.name}</h1>
                <p className={styles.role}>{resume.role}</p>
              </div>
            </div>
            <div className={styles.summaryCard}>
              <p className={styles.sectionLabel}>Professional Summary</p>
              <p>{resume.summary}</p>
            </div>
          </div>

            <div className={styles.contactCard}>
              <div>
                <h3 className={styles.contactTitle}>Contact</h3>
                <ul className={styles.contactList}>
                  {resume.contact.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        <span className={styles.contactLabel}>{item.label}</span>
                        <span className={styles.contactValue}>{item.value}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <button className={styles.pdfButton} onClick={handleDownload} disabled={downloading}>
                {downloading ? "Preparing PDF..." : "Download PDF"}
              </button>
            </div>
          </header>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Areas of Expertise</h2>
              <div className={styles.sectionBar} />
            </div>
            <div className={styles.chipWrap}>
              {resume.expertise.map((item) => (
                <span className={styles.chip} key={item}>{item}</span>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Work Experience</h2>
              <div className={styles.sectionBar} />
            </div>
            <div className={styles.experienceList}>
              {resume.experience.map((job) => (
                <article className={styles.card} key={job.company + job.period}>
                  <div className={styles.cardHeader}>
                    <div>
                      <p className={styles.cardTitle}>{job.title}</p>
                      <p className={styles.cardSubtitle}>{job.company}</p>
                    </div>
                    <p className={styles.period}>{job.period}</p>
                  </div>
                  <ul className={styles.bulletList}>
                    {job.bullets.map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Education</h2>
              <div className={styles.sectionBar} />
            </div>
            <div className={styles.educationList}>
              {resume.education.map((school) => (
                <article className={styles.card} key={school.school}>
                  <div className={styles.cardHeader}>
                    <div>
                      <p className={styles.cardTitle}>{school.degree}</p>
                      <p className={styles.cardSubtitle}>{school.school}</p>
                    </div>
                    <p className={styles.period}>{school.period}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
