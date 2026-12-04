import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { completedProjects } from "@/lib/completed-projects";
import { CompletedProjectList } from "@/components/completed-project-list";

const details = [
  { image: "/gardenplus-work/creative/poolside-pavilion.webp", alt: "Limestone pavilion with planters overlooking a reflecting pool", label: "Architectural hardscaping inspiration" },
  { image: "/gardenplus-work/soft-landscaping.jpg", alt: "Curving path with stepping stones, lawn and garden beds", label: "Planting and lawns" },
  { image: "/gardenplus-work/pool-landscape.jpg", alt: "Long pool alongside lush border planting", label: "Outdoor living" },
];

export function RecentProjects() {
  return (
    <section className="home-section home-work" aria-labelledby="home-work-title">
      <div className="home-shell">
        <div className="home-editorial-header">
          <h2 id="home-work-title" className="home-heading">Beauty in the <em>details.</em></h2>
          <div><p>A closer look at the planting, stonework and spaces that bring a garden together.</p><Link href="/portfolio" className="home-action">Explore our portfolio <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </div>
        <div className="home-work-photos">
          {details.map((detail) => (
            <figure className="home-work-photo" key={detail.image}>
              <div><Image fill sizes="(min-width: 1280px) 470px, (min-width: 720px) 33vw, 95vw" src={detail.image} alt={detail.alt} /></div>
              <figcaption>{detail.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="home-project-register">
          <div className="home-register-head">
            <h2>Completed Projects</h2>
            <Link href="/portfolio" className="home-action">View All Projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <CompletedProjectList projects={completedProjects.slice(0, 6)} />
        </div>
      </div>
    </section>
  );
}
