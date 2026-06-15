import { projects } from "./projectsData";
import { FaGithub, FaTelegram, FaEnvelope } from "react-icons/fa";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased selection:bg-blue-500/30">
      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800/60">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tight text-blue-400 hover:text-blue-300 transition-colors">
            Нурсултан.Dev
          </a>
          <nav className="flex gap-6 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-blue-400 transition-colors">О себе</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Навыки</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Проекты</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Контакты</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-32">
        {/* HERO SECTION */}
        <section id="hero" className="py-12 space-y-6 max-w-3xl animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 standard-border">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Доступен для интересных проектов и стажировок
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent leading-none">
            Привет, я Нурсултан Иматиллаев
          </h1>
          <p className="text-2xl font-semibold text-slate-300">
            Frontend Разработчик
          </p>
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
            Я специализируюсь на создании современных, быстрых и адаптивных интерфейсов на React. Превращаю сложные идеи в чистый код и удобные UX/UI решения, которые отлично работают на любых устройствах.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-medium text-sm shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5">
              Посмотреть работы
            </a>
            <a href="#contact" className="px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-600 font-medium text-sm transition-all hover:bg-slate-800/40">
              Связаться со мной
            </a>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="space-y-6 scroll-mt-24">
          <h2 className="text-3xl font-bold tracking-tight border-b border-slate-800 pb-3">О себе</h2>
          <div className="grid gap-6 md:grid-cols-3 text-slate-400 text-base leading-relaxed">
            <div className="md:col-span-2 space-y-4">
              <p>
                Мой путь во фронтенд-разработке начался с глубокого интереса к тому, как устроены современные веб-ресурсы. Мне нравится видеть мгновенный результат своей работы — как строки кода превращаются в живой интерактивный интерфейс, с которым взаимодействуют люди.
              </p>
              <p>
                Постоянно изучаю новые инструменты и лучшие практики веб-разработки. В каждый проект закладываю принципы семантической верстки, адаптивности и оптимизации производительности.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-800/20 border border-slate-800/80 space-y-4">
              <h3 className="text-sm font-semibold uppercase text-slate-200 tracking-wider">Мои приоритеты:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">🔹 Писать чистый и поддерживаемый код</li>
                <li className="flex items-center gap-2">🔹 Разбираться в деталях под капотом</li>
                <li className="flex items-center gap-2">🔹 Развиваться каждый день</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="space-y-6 scroll-mt-24">
          <h2 className="text-3xl font-bold tracking-tight border-b border-slate-800 pb-3">Технологии & Навыки</h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            <div className="p-5 rounded-2xl bg-slate-800/30 border border-slate-800 space-y-3">
              <h3 className="font-bold text-blue-400">Frontend Core</h3>
              <div className="flex flex-wrap gap-2">
                {["React", "JavaScript (ES6+)", "HTML5 / CSS3"].map(tech => (
                  <span key={tech} className="px-2.5 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-lg border border-slate-700">{tech}</span>
                ))}
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-800/30 border border-slate-800 space-y-3">
              <h3 className="font-bold text-emerald-400">Styling & Build</h3>
              <div className="flex flex-wrap gap-2">
                {["Tailwind CSS", "Vite", "PostCSS"].map(tech => (
                  <span key={tech} className="px-2.5 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-lg border border-slate-700">{tech}</span>
                ))}
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-800/30 border border-slate-800 space-y-3">
              <h3 className="font-bold text-purple-400">Tools & General</h3>
              <div className="flex flex-wrap gap-2">
                {["Git / GitHub", "REST API", "Responsive Design"].map(tech => (
                  <span key={tech} className="px-2.5 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-lg border border-slate-700">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="space-y-8 scroll-mt-24">
          <h2 className="text-3xl font-bold tracking-tight border-b border-slate-800 pb-3">Мои проекты</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {projects.map((project) => (
              <div key={project.id} className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800/80 hover:border-slate-700 transition flex flex-col justify-between group shadow-md">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-200 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-0.5 text-xs bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 pt-6 text-sm font-medium border-t border-slate-800/40 mt-6">
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                    GitHub Исходник
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-200 transition-colors">
                    Живой сайт →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="space-y-6 scroll-mt-24 py-8 border-t border-slate-800/60">
          <h2 className="text-3xl font-bold tracking-tight">Контакты</h2>
          <p className="text-slate-400 max-w-md text-sm leading-relaxed">
            Буду рад обсудить стажировку, совместную разработку или ответить на вопросы. Напиши мне на любой удобной платформе:
          </p>
          <div className="flex gap-6 text-2xl pt-2">
            <a href="https://github.com/zulunovnurik555-afk" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-100 transition-colors" title="GitHub">
              <FaGithub />
            </a>
            <a href="https://t.me" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors" title="Telegram">
              <FaTelegram />
            </a>
            <a href="mailto:zulunovnurik555@gmail.com" className="text-slate-400 hover:text-red-400 transition-colors" title="Email">
              <FaEnvelope />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/40 py-8 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Иматиллаев Нурсултан. Все права защищены.</p>
      </footer>
    </div>
  );
}