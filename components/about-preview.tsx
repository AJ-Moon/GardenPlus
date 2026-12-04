import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { LazyVideo } from "@/components/lazy-video";
import { siteConfig } from "@/lib/site-content";

export function AboutPreview() {
  return (
    <section className="home-story home-section" aria-labelledby="home-story-title">
      <div className="home-shell home-story-grid">
        <Reveal from="left" duration={0.8} className="home-story-media">
          <figure className="home-story-film">
            <div className="home-story-reel">
              <LazyVideo
                ambient
                src="/gardenplus-work/our-story-reel.mp4"
                poster="/gardenplus-work/our-story-poster.webp"
                label="Completed GardenPlus residential landscape"
              />
            </div>
            <figcaption>A walkthrough of a GardenPlus garden</figcaption>
          </figure>
          <div className="home-story-picture">
            <Image fill sizes="(min-width: 1200px) 188px, (min-width: 700px) 16vw, 29vw" src="/gardenplus-work/garden-pergola.jpg" alt="Timber garden pavilion overlooking a planted water feature" />
          </div>
        </Reveal>
        <Reveal from="right" delay={0.15} duration={0.8} className="home-story-copy">
          <p className="home-label">About GardenPlus</p>
          <h2 id="home-story-title" className="home-heading">Over Three Decades of <em>Green Excellence</em></h2>
          <p>For over three decades, GardenPlus has been transforming outdoor spaces into timeless landscapes of beauty and function. Founded in {siteConfig.founded}, the company was built on a passion for nature, design and craftsmanship.</p>
          <p>At GardenPlus, we believe every outdoor space has the potential to become a serene and inspiring environment. Our team works closely with clients to design and maintain landscapes that are not only visually stunning but also practical and sustainable.</p>
          <p>From elegant garden layouts to complete landscaping solutions across Pakistan, we combine creativity with expertise to bring your vision to life while respecting the natural character of the land.</p>
          <Link href="/about" className="home-action">Our Story <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
