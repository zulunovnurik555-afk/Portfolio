import { projects } from "./projectsData";
import { FaGithub, FaTelegram, FaEnvelope } from "react-icons/fa";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased">
      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tight text-blue-400">Dev.Portfolio</a>
          <nav className="flex gap-6 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-blue-400 transition">О себе</a>
            <a href="#projects" className="hover:text-blue-400 transition">Проекты</a>
            <a href="#contact" className="hover:text-blue-400 transition">Контакты</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-24">
        {/* HERO */}
        <section id="hero" className="py-12 space-y-6 max-w-2xl">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Привет, я Frontend Разработчик
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Создаю современные, быстрые и отзывчивые интерфейсы на React. Люблю чистый код и удобные UX/UI решения.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 font-medium text-sm transition">
              Посмотреть работы
            </a>
            <a href="#contact" className="px-5 py-2.5 rounded-lg border border-slate-700 hover:border-slate-600 font-medium text-sm transition">
              Связаться
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="space-y-4 scroll-mt-20">
          <h2 className="text-2xl font-bold tracking-tight">Технологии & Навыки</h2>
          <div className="flex flex-wrap gap-2">
            {["React", "JavaScript", "Tailwind CSS", "Vite", "Git", "HTML/CSS", "PostCSS"].map((tech) => (
              <span key={tech} className="px-3 py-1 text-sm font-medium bg-slate-800 text-slate-300 rounded-md border border-slate-700">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="space-y-6 scroll-mt-20">
          <h2 className="text-2xl font-bold tracking-tight">Мои проекты</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <div key={project.id} className="p-6 rounded-xl bg-slate-800/50 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-200">{project.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-xs bg-blue-500/10 text-blue-400 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 pt-6 text-sm font-medium">
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition">GitHub</a>
                  <a href={project.live} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-300 transition">Демо</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="space-y-6 scroll-mt-20 py-6 border-t border-slate-800">
          <h2 className="text-2xl font-bold tracking-tight">Контакты</h2>
          <p className="text-slate-400 max-w-md text-sm">
            Буду рад обсудить сотрудничество или ответить на вопросы. Напиши мне в удобной для тебя платформе:
          </p>
          <div className="flex gap-5 text-2xl text-slate-400">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-100 transition"><FaGithub /></a>
            <a href="https://t.me" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition"><FaTelegram /></a>
            <a href="zulunovnurik555@gmail.com" className="hover:text-red-400 transition"><FaEnvelope /></a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}
