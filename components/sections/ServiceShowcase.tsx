import React from "react";
import { Section } from "@/components/ui-shared/Section";
import { H2, Lead, Small, Muted } from "@/components/ui-shared/Typography";
import { services } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Search, Database, Users } from "lucide-react";

const iconMap = {
  "book-open": BookOpen,
  "search": Search,
  "database": Database,
  "users": Users,
};

export const ServiceShowcase = () => {
  return (
    <Section background="muted">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <Small className="text-accent uppercase tracking-[0.2em] font-bold mb-2 block text-center">
          Our Services
        </Small>
        <H2>More Than Just Books</H2>
        <Lead>
          BookSphere provides the tools and environment needed for academic 
          excellence and community growth.
        </Lead>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => {
          const Icon = iconMap[service.icon as keyof typeof iconMap] || BookOpen;
          return (
            <Card key={service.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-background/50 backdrop-blur-sm">
              <CardContent className="pt-8 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-bold mb-3">{service.title}</h3>
                <Muted className="text-sm leading-relaxed">
                  {service.description}
                </Muted>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
};
