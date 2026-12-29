import React, { useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Github, ArrowUpRight, Maximize2, ArrowLeft, ArrowRight, X, Images } from 'lucide-react';

const gallery = PROJECTS.filter(project => project.image);

function Screenshot({ project, onOpen }) {
  return (
    <button type="button" data-cursor="link" onClick={() => onOpen(project)}
      aria-label={`Enlarge ${project.title} screenshot`}
      className="group/shot relative block w-full overflow-hidden rounded-sm border border-white/15 bg-[#111114] focus-visible:outline-white">
      <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" decoding="async"
        className="aspect-video w-full object-contain motion-safe:transition-transform duration-500 group-hover/shot:scale-[1.015]" />
      <span className="absolute bottom-3 right-3 bg-black/80 p-2 text-white rounded-sm">
        <Maximize2 size={16} />
      </span>
    </button>
  );
}

export default function SelectedWork() {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const current = gallery[index];

  function showScreenshot(project) {
    setIndex(gallery.indexOf(project));
    dialog.current.showModal();
  }

  function move(step) {
    setIndex(value => (value + step + gallery.length) % gallery.length);
  }

  return (
    <section id="work" className="relative w-full py-28 md:py-40 bg-[#050505] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/[0.08] pb-8 mb-20 md:mb-28">
          <div>
            <span className="font-mono text-xs md:text-sm tracking-[0.3em] text-silver-400 uppercase">
              02 // PROJECTS
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-[0.03em] text-white">
              THINGS I'VE BUILT.
            </h2>
          </div>
          <div className="mt-6 md:mt-0 font-mono text-xs text-silver-400 tracking-[0.2em] uppercase">
            {PROJECTS.length} PROJECTS
            <button type="button" onClick={() => showScreenshot(gallery[0])} data-cursor="link"
              className="mt-3 flex items-center gap-2 border border-white/25 px-4 py-3 text-white hover:bg-white/10">
              <Images size={16} /> View {gallery.length} screenshots
            </button>
          </div>
        </div>

        {/* Full-Width Project Experiences */}
        <div className="space-y-32 md:space-y-44">
          {PROJECTS.filter(project => project.highlights).map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <article
                key={project.title}
                data-cursor="project"
                className="relative group border-b border-white/[0.08] pb-24 md:pb-36 last:border-b-0"
              >
                {/* Top Meta Bar */}
                <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-white/[0.05]">
                  <div className="flex items-baseline gap-4 md:gap-8">
                    <span className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-silver-500/50 group-hover:text-white transition-colors duration-500 select-none">
                      {project.number}
                    </span>
                    <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-silver-400 uppercase">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs md:text-sm text-silver-500 tracking-widest">
                    {project.year}
                  </span>
                </div>

                {/* Main Case Study Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Visual Preview Area */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Screenshot project={project} onOpen={showScreenshot} />

                    {project.secondaryImage && (
                      <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="border border-white/[0.06] bg-[#0c0c10] p-2 overflow-hidden">
                          <img
                            src={project.secondaryImage}
                            alt="Blueprint Telemetry"
                            className="w-full h-auto object-cover opacity-80 hover:opacity-100 transition-opacity"
                          />
                        </div>
                        {project.logoImage && (
                          <div className="border border-white/[0.06] bg-[#0c0c10] p-4 flex items-center justify-center">
                            <img
                              src={project.logoImage}
                              alt="TDBD Engineering Logo"
                              className="max-h-20 w-auto object-contain brightness-110"
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Content & Case Study Details */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-between space-y-8 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                        {project.title}
                      </h3>
                      <p className="mt-3 font-mono text-xs md:text-sm text-silver-300 tracking-[0.1em] uppercase">
                        "{project.editorialQuote}"
                      </p>
                      <p className="mt-6 text-sm md:text-base font-light text-silver-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Technical Meta Table */}
                    <div className="space-y-4 pt-6 border-t border-white/[0.08]">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.25em] text-silver-500 uppercase block mb-1">
                          ROLE
                        </span>
                        <span className="font-mono text-xs md:text-sm text-silver-200 uppercase font-medium">
                          {project.role}
                        </span>
                      </div>

                      <div>
                        <span className="font-mono text-[10px] tracking-[0.25em] text-silver-500 uppercase block mb-2">
                          STACK
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 text-[11px] font-mono tracking-wider bg-white/[0.03] border border-white/[0.08] text-silver-300 hover:border-white/30 hover:text-white transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Case Highlights */}
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.25em] text-silver-500 uppercase block mb-2">
                          KEY ARCHITECTURAL HIGHLIGHTS
                        </span>
                        <ul className="space-y-2">
                          {project.highlights.map((item, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2.5 text-xs text-silver-400 font-light leading-relaxed">
                              <span className="text-silver-500 mt-0.5">◈</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-4 pt-4">
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="link"
                          className="px-6 py-3 bg-white text-black font-mono text-xs tracking-[0.2em] font-semibold uppercase hover:bg-silver-200 transition-all duration-300 flex items-center gap-2"
                        >
                          <span>LIVE DEMO</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : null}

                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="link"
                          className="px-6 py-3 border border-white/20 text-white font-mono text-xs tracking-[0.2em] uppercase hover:border-white/70 hover:bg-white/[0.04] transition-all duration-300 flex items-center gap-2"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>SOURCE REPOSITORY</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-x-12">
          {PROJECTS.filter(project => !project.highlights).map(project => (
            <article key={project.title} className="flex flex-col border-t border-white/15 py-10">
              {project.image && (
                <div className="mb-6">
                  <Screenshot project={project} onOpen={showScreenshot} />
                </div>
              )}
              <div className="font-mono text-xs uppercase tracking-widest text-silver-400">
                {project.number} / {project.category}
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold text-white">{project.title}</h3>
              <p className="mt-4 leading-relaxed text-silver-300">{project.description}</p>
              <p className="mt-5 font-mono text-xs leading-6 text-silver-400">{project.technologies.join(' · ')}</p>
              <div className="mt-auto flex gap-6">
                {[['Live demo', project.demo], ['Source', project.github]].map(([label, url]) => url && (
                  <a key={label} href={url} aria-label={label + ' for ' + project.title}
                    target="_blank" rel="noreferrer" data-cursor="link"
                    className="mt-6 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white underline underline-offset-4">
                    {label} <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog ref={dialog} aria-label="Project screenshots" data-lenis-prevent=""
        className="project-gallery m-auto w-[94vw] max-w-6xl bg-[#101012] text-white border border-white/15 backdrop:bg-black/90"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
        <div className="flex items-center justify-between gap-2 p-3 sm:px-6">
          <span aria-live="polite" className="font-mono text-xs sm:text-sm uppercase">
            {index + 1} / {gallery.length} &nbsp; {current.title}
          </span>
          <div className="flex">
            <button type="button" aria-label="Previous screenshot" className="p-3 hover:bg-white/10" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
            <button type="button" aria-label="Next screenshot" className="p-3 hover:bg-white/10" onClick={() => move(1)}><ArrowRight size={19} /></button>
            <button type="button" aria-label="Close gallery" className="p-3 hover:bg-white/10" onClick={() => dialog.current.close()}><X size={19} /></button>
          </div>
        </div>
        <img key={current.image} src={current.image} alt={`${current.title} screenshot`}
          className="w-full max-h-[75dvh] object-contain bg-black" />
      </dialog>
    </section>
  );
}

