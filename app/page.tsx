import { Suspense } from 'react';
import Image from 'next/image';

// --- Content Data (FINAL BRAND CONTENT) ---

/** 
 * Component simulating CMS fetching for core profile data.
 */
async function fetchProfileData() {
  return {
    heroTagline: "CEO of Pentaprism Technologies | AI & Business Automation Leader",
    bioParagraph: `I am Syed Hamza Gilani, a seasoned executive and technologist with over 8 years of experience dedicated to reinventing enterprise processes. As CEO of Pentaprism Technologies, I lead the development of an Agentic OS platform that provides transformative business process automation for highly regulated industries like Real Estate and Insurance. Our mission is clear: using multi-agent orchestration to eliminate manual labor, save man-hours, and deliver unprecedented cost efficiencies across enterprise operations. My background includes serving as the Deputy Director at the National Center of Artificial Intelligence (NCAI) in Islamabad, providing a deep academic grounding combined with practical real-world deployment expertise.`,
    contactLinks: {
      github: "https://github.com/hamzagilani8", 
      linkedin: "your_linkedin_profile" // Remember to update this credential!
    }
  };
}

/**
 * Component simulating CMS fetching for key business domains/projects.
 */
async function fetchProjects() {
  return [
    {
      id: 'real-estate',
      title: 'Real Estate Transaction Automation',
      description: 'Implementing Agentic OS to streamline title verification, document handling, and sales workflows in the real estate sector.',
      link: "https://pentaprismtech.com/re-" // Placeholder link (Update with live URL)
    },
    {
      id: 'insurance-claims',
      title: 'Insurance Claims Optimization',
      description: 'Automating the complex claims lifecycle—from initial report to payout approval—significantly reducing cycle time and cost.',
      link: "https://pentaprismtech.com/ins-" // Placeholder link (Update with live URL)
    },
  ];
}

// --- Component Definitions (Updated with Context) ---

function HeroSection({ tagline }: { tagline: string }) {
  return (
    <section id="hero" className="py-12 sm:py-20 text-center">
      <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tighter text-zinc-900 dark:text-white mb-3">{`Syed Hamza Gilani`}</h1>
      <p className="text-2xl sm:text-3xl text-indigo-700 dark:text-indigo-400 font-semibold mb-6">{tagline}</p>
    </section>
  );
}

function AboutSection({ bio }: { bio: string }) {
  return (
    <div className="py-16 border-t border-zinc-200 dark:border-zinc-800">
        <h2 className="text-3xl font-bold mb-8 text-center text-zinc-900 dark:text-white">The Vision: AI & Business Automation</h2>
        <div className="max-w-3xl mx-auto text-lg leading-relaxed">{bio}</div>
    </div>
  );
}

function PortfolioSection({ projects }: { projects: any[] }) {
    return (
      <div className="py-16 border-t border-zinc-200 dark:border-zinc-800">
        <h2 className="text-3xl font-bold mb-8 text-center text-zinc-900 dark:text-white">Driving Digital Transformation</h2>
        <p className='text-center max-w-xl mx-auto mb-10 text-zinc-600 dark:text-zinc-400'>Our solutions focus on automating complex institutional workflows to deliver measurable reductions in overhead and operational cost.</p>
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12 max-w-5xl mx-auto">
          {projects.map((project) => (
            <div key={project.id} className="bg-white dark:bg-zinc-900 p-8 rounded-xl shadow-lg hover:shadow-indigo-300/20 transition duration-500 border border-indigo-100 dark:border-indigo-900">
              <h3 className="text-3xl font-extrabold mb-2 text-indigo-600 dark:text-indigo-400">{project.title}</h3>
              <p className="mb-6 text-zinc-600 dark:text-zinc-400">{project.description}</p>
              <a href={project.link} className="inline-flex items-center font-medium text-indigo-500 hover:underline">
                View Use Case <span aria-hidden="true">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    );
}

function ContactSection({ contactLinks }: { contactLinks: any }) {
  return (
    <div className="py-16 border-t border-zinc-200 dark:border-zinc-800 text-center">
        <h2 className="text-3xl font-bold mb-8 text-zinc-900 dark:text-white">Connect & Collaborate</h2>
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a href={`mailto:${contactLinks.email || 'your_email@example.com'}`} className="text-xl hover:underline font-medium">✉️ Email Me</a>
            {/* NOTE: Replace /github-icon.svg and /linkedin-icon.svg with actual paths or remove the Image component */}
            <a href={contactLinks.github} target="_blank" rel="noopener noreferrer" className="text-xl hover:underline font-medium flex items-center gap-2"><Image src="/github-icon.svg" width={24} height={24} alt="" /> GitHub</a >
            <a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-xl hover:underline font-medium flex items-center gap-2"><Image src="/linkedin-icon.svg" width={24} height={24} alt="" /> LinkedIn</a >

        </div>
    </div>
  );
}

export default async function Home() {
  // 1. Fetch all data in parallel to optimize loading time
  const [profileData, projects] = await Promise.all([
    fetchProfileData(), 
    fetchProjects()
  ]);
  
  return (
    <div className="min-h-screen flex flex-col items-start justify-center bg-zinc-50 py-24 dark:bg-black dark:text-white">
      <main className="w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Structure remains: Hero -> About -> Portfolio -> Contact */}
        
        {/* 1. Hero Section (Uses profile data) */}
        <HeroSection tagline={profileData.heroTagline} />

        {/* 2. About Me Section (Uses profile data) */}
        <AboutSection bio={profileData.bioParagraph} />

        {/* 3. Projects/Portfolio Section (Uses fetched projects) */}
        <PortfolioSection projects={projects} />

        {/* 4. Contact Section (Pulls contact links from profile data) */}
        <ContactSection contactLinks={{ ...profileData.contactLinks, email: 'syed@pentaprismtech.com' }}/>

      </main>
    </div>
  );
}