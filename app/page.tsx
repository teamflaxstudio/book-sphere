import { Hero } from "@/components/sections/Hero";
import { FeaturedBooks } from "@/components/sections/FeaturedBooks";
import { ServiceShowcase } from "@/components/sections/ServiceShowcase";
import { Section } from "@/components/ui-shared/Section";
import { H2, Lead, Small } from "@/components/ui-shared/Typography";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      
      <FeaturedBooks />

      <ServiceShowcase />

      {/* Static Mission Section */}
      <Section background="accent" className="text-center">
        <div className="max-w-3xl mx-auto">
          <Small className="text-primary font-bold uppercase tracking-widest mb-4 block">
            Since 1924
          </Small>
          <H2 className="text-4xl mb-6">A Sanctuary for Curious Minds</H2>
          <Lead className="mb-8 text-primary/80">
            "The library is a place where you can lose your path and find your purpose. 
            At BookSphere, we preserve the past to inspire the future."
          </Lead>
          <Button variant="default" size="lg" className="rounded-none px-8">
            Become a Member
          </Button>
        </div>
      </Section>
    </div>
  );
}

