import placeholderProjectImg from "../assets/photo1.png";
import { HiArrowUpRight } from "react-icons/hi2"
import realEstateImg from "../assets/photo2.png";
import shoppingStoreImg from "../assets/photo3.png";
import trendScrapeImg from "../assets/photo4.png"

export default function Projects() {
  const projects = [
   {
  title: "Real Estate & Property Listing Portal",
  description:
    "Property listing platform with CRUD operations, search and filtering, JWT authentication, and multi-image gallery upload support.",
  tech: ["FastAPI", "SQLAlchemy", "Pydantic", "React"],
  image: realEstateImg,
  isPlaceholder: false,
  githubUrl: "https://github.com/Fathimahasna123/Property-Listing-Portal.git",
  liveUrl: "",
},
   {
  title: "TrendScrape API",
  description:
    "An automated web scraper and trend aggregator application developed using Django and Django REST Framework (DRF), featuring a custom dark-mode Bootstrap UI, real-time data scraping, structured database storage, and search/filtering API endpoints.",
  tech: ["Django", "DRF", "Python", "Bootstrap"],
  image: trendScrapeImg,
  isPlaceholder: true, 
  githubUrl: "https://github.com/FathimaHasna123/TrendScrapp-apierp.git",
  liveUrl: "",
},
    {
  title: "Online Shopping Store",
  description:
    "A web application designed to manage product catalogs, handle user login/registration, and facilitate seamless cart management and order processing using Django, HTML, and CSS.",
  tech: ["Django", "HTML", "CSS", "Python"],
  image: shoppingStoreImg,
  isPlaceholder: false,
  githubUrl: "https://github.com/Fathimahasna123/shopping_store_django.git",
  liveUrl: "",
},
  ];

  return (
    <section id="projects" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Projects
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected builds and practical work.
          </h2>
         
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-accent/50"
            >
              {/* Project Image Space */}
              <div className="relative aspect-video w-full overflow-hidden bg-bg-dark">
                <img
                  src={project.image}
                 alt={`${project.title} temporary preview`}
                  className="h-full w-full object-cover object-center opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-bg-dark px-2.5 py-1 text-xs font-medium text-white/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4 text-sm font-medium">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-white transition hover:text-accent"
                  >
                    GitHub
                    <HiArrowUpRight className="h-4 w-4" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-accent transition hover:underline"
                    >
                      Live Demo
                      <HiArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}