import { motion } from 'framer-motion'
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt, FaUserTie } from 'react-icons/fa'
import profileImage from './assets/profile.png'

type SectionHeadingProps = {
  title: string
  highlight: string
  subtitle?: string
}

type LanguageProps = {
  code: string
  level: string
}

const navLinks = ['Home', 'About', 'Experience', 'Language', 'Work', 'Contact']
const chipSkills = ['Node.js', 'TypeScript', 'JavaScript', 'Tailwind', 'Redux', 'Next.js', 'Express', 'MongoDB']
const hobbies = ['Building coding projects', 'Learning new technologies', 'Designing clean UI', 'Solving technical problems']

const reveal = {
  initial: { opacity: 0, y: 35 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6 },
}

function SectionHeading({ title, highlight, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">
        {title} <span className="text-cyan-600">{highlight}</span>
      </h2>
      {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
    </div>
  )
}

function AvatarCircle({ size = 'large', label = 'Asho Abdi Elmi' }: { size?: 'large' | 'small'; label?: string }) {
  const sizes = size === 'large' ? 'h-72 w-72 sm:h-80 sm:w-80' : 'h-52 w-52 sm:h-60 sm:w-60'
  return (
    <div className={`avatar-ring ${sizes}`}>
      <div className="avatar-inner">
        <img src={profileImage} alt={label} className="avatar-photo" />
      </div>
    </div>
  )
}

function ExperienceCard({ title, company, desc }: { title: string; company: string; desc: string }) {
  return (
    <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.2 }} className="soft-card p-5 text-left">
      <h4 className="text-lg font-bold text-slate-800">{title}</h4>
      <p className="mt-1 text-sm font-semibold text-cyan-700">{company}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{desc}</p>
    </motion.article>
  )
}

function LanguageCircle({ code, level }: LanguageProps) {
  return (
    <div className="language-card">
      <div className="language-ring">
        <p className="text-base font-bold text-slate-700">{code}</p>
        <p className="text-xl font-black text-cyan-700">{level}</p>
      </div>
    </div>
  )
}

function BubbleBackground() {
  const bubbles = [
    'left-[6%] top-[6%] size-14',
    'left-[15%] top-[12%] size-8',
    'left-[35%] top-[18%] size-10',
    'left-[62%] top-[10%] size-14',
    'left-[84%] top-[14%] size-9',
    'left-[74%] top-[32%] size-16',
    'left-[8%] top-[35%] size-20',
    'left-[48%] top-[38%] size-12',
    'left-[88%] top-[46%] size-12',
    'left-[18%] top-[52%] size-10',
    'left-[57%] top-[62%] size-16',
    'left-[10%] top-[72%] size-14',
    'left-[32%] top-[79%] size-9',
    'left-[68%] top-[84%] size-20',
    'left-[86%] top-[78%] size-10',
  ]

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {bubbles.map((pos) => (
        <span key={pos} className={`bubble ${pos}`} />
      ))}
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#eef7ff] text-slate-800">
      <BubbleBackground />

      <header className="sticky top-3 z-50 mx-auto w-[96%] max-w-6xl rounded-full border border-cyan-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm sm:px-7">
        <nav className="flex items-center justify-between">
          <a href="#home" className="text-xl font-extrabold text-cyan-700">
            Portfolio.
          </a>
          <ul className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
            {navLinks.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="transition hover:text-cyan-700">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
        <section id="home" className="grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-16">
          <motion.div {...reveal}>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Asho Abdi Elmi</p>
            <h1 className="text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
              Hi, I&apos;m <span className="text-cyan-600">Full Stack Developer</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Passionate developer focused on building modern web applications and solving real-world
              problems.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn-primary">
                View Projects
              </a>
              <a href="/Asho-Abdi-Elmi-CV.pdf" download className="btn-outline inline-flex items-center gap-2">
                <FaDownload />
                Download CV
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div {...reveal} className="relative flex items-center justify-center">
            <AvatarCircle />
            <span className="floating-tag left-6 top-6">TS</span>
            <span className="floating-tag right-4 top-20">API</span>
            <span className="floating-tag bottom-12 left-9">Node</span>
            <span className="floating-tag bottom-20 right-8">React</span>
          </motion.div>
        </section>

        <motion.section {...reveal} className="chip-wrap">
          {chipSkills.map((chip) => (
            <span key={chip} className="tech-chip">
              {chip}
            </span>
          ))}
        </motion.section>

        <motion.section {...reveal} id="about" className="grid items-center gap-10 py-16 lg:grid-cols-2">
          <div className="flex justify-center">
            <AvatarCircle size="small" label="About Me" />
          </div>
          <div>
            <SectionHeading title="About" highlight="Me" />
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              I am a Computer Science graduate from Somali International University (2021-2025), based in
              Mogadishu, Somalia. I am hardworking, analytical, responsible, and a dependable team player
              who can work effectively under pressure to deliver high-quality results.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-cyan-700">5+</p>
                <p className="text-xs text-slate-500">Years Passion</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-700">50+</p>
                <p className="text-xs text-slate-500">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-700">30+</p>
                <p className="text-xs text-slate-500">Happy Clients</p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section {...reveal} id="experience" className="py-16">
          <SectionHeading
            title="My"
            highlight="Experience"
            subtitle="My professional journey and educational background in web development"
          />
          <div className="grid gap-5 lg:grid-cols-[1fr_auto_1fr]">
            <div className="space-y-5">
              <ExperienceCard
                title="SIU Academic Registrar"
                company="Somali International University (Aug 2025 - Dec 2025)"
                desc="Managed records and academic processes with high responsibility, organization, and systems awareness."
              />
              <ExperienceCard
                title="Frontend Development"
                company="Portfolio Projects"
                desc="Built responsive interfaces with React, Tailwind CSS, and strong usability focus."
              />
            </div>

            <div className="mx-auto hidden self-center lg:block">
              <div className="avatar-center">
                <FaUserTie className="text-5xl text-cyan-700" />
              </div>
            </div>

            <div className="space-y-5">
              <ExperienceCard
                title="Bachelor of Computer Science"
                company="Somali International University (2021 - 2025)"
                desc="Built a strong foundation in software engineering, algorithms, and full stack development."
              />
              <ExperienceCard
                title="Full Stack Focus"
                company="MERN Stack Practice"
                desc="Developed complete systems with authentication, APIs, and data-driven dashboards."
              />
            </div>
          </div>
        </motion.section>

        <motion.section {...reveal} id="language" className="py-16">
          <SectionHeading title="Languages I" highlight="Speak" subtitle="Communicating with the world in multiple languages" />
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            <LanguageCircle code="SO" level="100%" />
            <LanguageCircle code="EN" level="80%" />
            <LanguageCircle code="AR" level="50%" />
            <LanguageCircle code="FR" level="30%" />
          </div>
        </motion.section>

        <motion.section {...reveal} id="work" className="py-16">
          <SectionHeading title="Featured" highlight="Projects" />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <ExperienceCard
              title="Graduation Management System"
              company="MERN Stack"
              desc="System for graduation planning, document tracking, and student status workflows."
            />
            <ExperienceCard
              title="Hospital Management System"
              company="React + Node.js"
              desc="Application for patient records, scheduling, and staff operations."
            />
            <ExperienceCard
              title="E-learning Platform"
              company="React + APIs"
              desc="Course delivery system with progress tracking and class management features."
            />
          </div>
        </motion.section>

        <motion.section {...reveal} className="py-10">
          <SectionHeading title="Creative" highlight="Hobbies" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hobbies.map((item) => (
              <div key={item} className="soft-card p-4 text-center text-sm font-semibold text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section {...reveal} id="contact" className="py-16">
          <SectionHeading title="Contact" highlight="Me" />
          <div className="grid gap-6 rounded-3xl border border-cyan-100 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8 lg:grid-cols-2">
            <div className="space-y-4">
              <a href="mailto:Kayfabdi45@gmail.com" className="contact-link">
                <FaEnvelope className="text-cyan-700" />
                Kayfabdi45@gmail.com
              </a>
              <a href="tel:+252612457628" className="contact-link">
                <FaPhoneAlt className="text-cyan-700" />
                +252-61-2457628
              </a>
              <a href="https://github.com/Kayfabdi45" target="_blank" rel="noreferrer" className="contact-link">
                <FaGithub className="text-cyan-700" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/asho-abdi-elmi"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <FaLinkedin className="text-cyan-700" />
                LinkedIn
              </a>
            </div>
            <div className="grid gap-3">
              <input type="text" placeholder="Your name" className="form-input" />
              <input type="email" placeholder="Your email" className="form-input" />
              <textarea rows={4} placeholder="Your message" className="form-input" />
              <button type="button" className="btn-primary mt-1">
                Send Message
              </button>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-cyan-100 bg-white/70 px-4 py-8 text-center text-sm text-slate-600 backdrop-blur-sm">
        <p className="font-semibold text-slate-700">Asho Abdi Elmi - Full Stack Developer</p>
        <p className="mt-2">© {new Date().getFullYear()} All Rights Reserved.</p>
      </footer>
    </div>
  )
}
