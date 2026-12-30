
import ConnectSection from "@/components/home/ConnectSection";
import FooterMain from "@/components/home/FooterMain";
import HeaderIntro from "@/components/home/HeaderIntro";
import HomeClient from "@/components/home/HomeClient";
import JobItem from "@/components/home/JobItem";
import MobileNav from "@/components/home/MobileNav";
import ProjectsList from "@/components/home/ProjectsList";
import ThoughtsList from "@/components/home/ThoughtsList";

export default function Home() {

  const jobs = [
    {
      year: "2026",
      role: "Software Engineer",
      company: "LTM | Bengaluru, India",
      description: [
        "Supported and maintained enterprise web applications built with Next.js across multiple global markets."
      ],
      tech: ["Next.js", "TypeScript", "React", "PostgreSQL"],
    },
    {
      year: "2025",
      role: "Research Intern",
      company: "RNS | Bengaluru, India",
      description: [
        "Developed and optimized deep learning models for agricultural disease classification and prediction."
      ],
      tech: [
        "Python",
        "TensorFlow",
        "OpenCV",
        "CNN",
        "Deep Learning",
        "Computer Vision",
      ],
    },
  ];

  const projects = [
    {
      name: "NexTask",
      description:
        "A modern full-stack productivity platform for managing projects, tasks, and personal todos from a unified dashboard. Features secure authentication, project workspaces, task prioritization, progress tracking, and user-specific data isolation with a responsive, production-ready interface.",
      tech: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Auth.js",
        "Tailwind CSS"
      ],
      link: "https://nex-task-phi.vercel.app/",
      slug: "nextask",
    },
    {
      name: "Twiggy Genie",
      description:
        "An AI food-ordering assistant that finds dishes, fills the cart, and places the order after you confirm. Works through its own chat or any AI assistant over MCP, with allergen, diet, and budget rules enforced in code.",
      tech: [
        "Next.js",
        "TypeScript",
        "MCP",
        "AI SDK",
        "Google Gemini",
        "PostgreSQL",
      ],
      link: "https://twiggy-genie-opal-mu.vercel.app",
      slug: "twiggy-genie",
    },
    {
      name: "Bola vs Likha",
      description:
        "A web app that checks what an insurance agent said against what the policy paper says. Speak the promise, photograph the policy, and see what doesn't match, with the exact policy line, in 11 languages.",
      tech: [
        "JavaScript",
        "Node.js",
        "Sarvam AI",
        "PostgreSQL",
        "Vercel Functions",
      ],
      link: "https://bola-vs-likha.vercel.app",
      slug: "bola-vs-likha",
    },
  ];

  const thoughts = [
    {
      title:
        "When Retries Make Things Worse: Lessons from the GitHub Outage",
      excerpt:
        "A practical look at how a GitHub outage turned into a lesson on retry storms, exponential backoff, circuit breakers, and building fault-tolerant distributed systems.",
      date: "Jun 2026",
      readTime: "6 min",
      slug: "when-retries-make-things-worse-lessons-from-the-github-outage",
    },
    {
      title:
        "Understanding SSR, CSR and SSG in Next.js",
      excerpt:
        "A practical guide to understanding SSR, CSR, and SSG in Next.js, why they exist, how they work, and the trade-offs behind each rendering strategy.",
      date: "Jun 2026",
      readTime: "6 min",
      slug: "understanding-ssr-csr-and-ssg-in-nextjs",
    },
  ];

  const socials = [
    { name: "GitHub", handle: "@Sohail52", url: "https://github.com/Sohail52" },
    {
      name: "X (Formerly Twitter)",
      handle: "@syedsohail",
      url: "https://x.com/syedsohail1",
    },
    {
      name: "LinkedIn",
      handle: "@syed-sohail",
      url: "https://www.linkedin.com/in/syed-sohail-mehmood-848763229/",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <HomeClient />
      <MobileNav />

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header id="intro" className="min-h-screen max-sm:min-h-svh max-sm:pt-12 max-sm:pb-28 flex items-center">
          <HeaderIntro />
        </header>

        <section id="work" className="min-h-screen max-sm:min-h-0 py-12 sm:py-32">
          <div className="space-y-6 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-4">
              <h2 className="text-3xl sm:text-4xl font-medium">
                Experience
              </h2>
              <div className="text-sm text-muted-foreground font-mono">
                2025 - {new Date().getFullYear()}
              </div>
            </div>

            <div className="space-y-2 sm:space-y-12">
              {jobs.map((job, index) => (
                <div key={index} className="space-y-2 sm:space-y-12">
                  <JobItem job={job} index={index} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="min-h-screen max-sm:min-h-0 py-12 sm:py-32 lg:opacity-15"
        >
          <ProjectsList projects={projects} />
        </section>

        <section
          id="thoughts"
          className="min-h-screen max-sm:min-h-0 py-12 sm:py-32 lg:opacity-15"
        >
          <ThoughtsList posts={thoughts} />
        </section>

        <section id="connect" className="py-12 sm:py-32">
          <ConnectSection socials={socials} />
        </section>

        <FooterMain />
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-24 bg-linear-to-t from-background via-background/80 to-transparent pointer-events-none"></div>
    </div>
  );
}
