import { useState, useEffect } from "react";
import { translations } from "./languages.js";
import { FaGithub, FaTelegram, FaEnvelope, FaSpinner, FaCodeBranch, FaStar } from "react-icons/fa";

export default function App() {
  const [lang, setLang] = useState("ru");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const t = translations[lang];

  // Автоматический запрос к GitHub API при загрузке страницы
  useEffect(() => {
    fetch("https://api.github.com/users/zulunovnurik555-afk/repos?sort=updated&per_page=6")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // Отфильтруем форки, оставим только твои личные проекты
          const myProjects = data.filter(repo => !repo.fork);
          setRepos(myProjects);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка загрузки репозиториев:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased selection:bg-blue-500/30">
      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800/60">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tight text-blue-400 hover:text-blue-300 transition-colors">
            Нурсултан.Dev
          </a>
          
          <div className="flex items-center gap-6">
            <nav className="hidden sm:flex gap-6 text-sm font-medium text-slate-400">
              <a href="#about" className="hover:text-blue-400 transition-colors">{t.about}</a>
              <a href="#skills" className="hover:text-blue-400 transition-colors">{t.skills}</a>
              <a href="#projects" className="hover:text-blue-400 transition-colors">{t.projects}</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">{t.contact}</a>
            </nav>

            {/* ПЕРЕКЛЮЧАТЕЛЬ ЯЗЫКОВ */}
            <div className="flex gap-1.5 bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs font-semibold">
              {["ru", "ky", "en"].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1 rounded-md uppercase transition-all ${
                    lang === l ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-32">
        {/* HERO SECTION */}
        <section id="hero" className="py-12 space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t.status}
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent leading-none">
            {t.heroTitle}
          </h1>
          <p className="text-2xl font-semibold text-slate-300">
            {t.heroSubtitle}
          </p>
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
            {t.heroDesc}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-medium text-sm shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5">
              {t.btnWorks}
            </a>
            <a href="#contact" className="px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-600 font-medium text-sm transition-all hover:bg-slate-800/40">
              {t.btnContact}
            </a>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="space-y-6 scroll-mt-24">
          <h2 className="text-3xl font-bold tracking-tight border-b border-slate-800 pb-3">{t.aboutTitle}</h2>
          <div className="grid gap-6 md:grid-cols-3 text-slate-400 text-base leading-relaxed">
            <div className="md:col-span-2 space-y-4">
              <p>{t.aboutText1}</p>
              <p>{t.aboutText2}</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-800/20 border border-slate-800/80 space-y-4">
              <h3 className="text-sm font-semibold uppercase text-slate-200 tracking-wider">{t.prioritiesTitle}</h3>
              <ul className="space-y-2 text-sm">
                <li>{t.priority1}</li>
                <li>{t.priority2}</li>
                <li>{t.priority3}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="space-y-6 scroll-mt-24">
          <h2 className="text-3xl font-bold tracking-tight border-b border-slate-800 pb-3">{t.skillsTitle}</h2>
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

        {/* PROJECTS SECTION (ДИНАМИЧЕСКИЙ С GitHub API) */}
        <section id="projects" className="space-y-8 scroll-mt-24">
          <h2 className="text-3xl font-bold tracking-tight border-b border-slate-800 pb-3">{t.projectsTitle}</h2>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <FaSpinner className="animate-spin text-3xl text-blue-500" />
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {repos.map((repo) => (
                <div key={repo.id} className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800/80 hover:border-slate-700 transition flex flex-col justify-between group shadow-md">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-slate-200 group-hover:text-blue-400 transition-colors uppercase">
                        {repo.name.replace(/-/g, " ")}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        {repo.stargazers_count > 0 && (
                          <span className="flex items-center gap-1"><FaStar className="text-yellow-500"/> {repo.stargazers_count}</span>
                        )}
                        <span className="flex items-center gap-1"><FaCodeBranch /> {repo.language || "JS"}</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {repo.description || (lang === "ky" ? "Менин кодум камтылган коомдук репозиторий." : lang === "en" ? "Public repository containing my source code." : "Публичный репозиторий с моим исходным кодом.")}
                    </p>
                  </div>
                  <div className="flex gap-4 pt-6 text-sm font-medium border-t border-slate-800/40 mt-6">
                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                      {t.gitSource}
                    </a>
                    {repo.homepage && (
                      <a href={repo.homepage} target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                        {t.liveSite}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CONTACT SECTION + РАБОЧАЯ ФОРМА */}
        <section id="contact" className="grid gap-8 md:grid-cols-2 scroll-mt-24 py-8 border-t border-slate-800/60">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">{t.contact}</h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {t.contactDesc}
            </p>
            <div className="flex gap-6 text-2xl pt-2">
              <a href="https://github.com/zulunovnurik555-afk" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-100 transition-colors"><FaGithub /></a>
              <a href="https://t.me" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors"><FaTelegram /></a>
              <a href="mailto:zulunovnurik555@gmail.com" className="text-slate-400 hover:text-red-400 transition-colors"><FaEnvelope /></a>
            </div>
          </div>

          {/* Форма обратной связи */}
          <form action="https://formspree.io/f/xdavbebp" method="POST" className="space-y-4 bg-slate-800/20 p-6 rounded-2xl border border-slate-800">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Имя / Name</label>
              <input type="text" name="name" required className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Email</label>
              <input type="email" name="email" required className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Сообщение / Message</label>
              <textarea name="message" rows="4" required className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 transition-colors py-2.5 rounded-xl font-medium text-sm shadow-md">
              Send Message
            </button>
          </form>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/40 py-8 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Иматиллаев Нурсултан. {t.footerRights}</p>
      </footer>
    </div>
  );
}