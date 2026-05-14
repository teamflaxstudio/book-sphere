import React from "react";
import { Section } from "@/components/ui-shared/Section";
import { H1, H2, Small, Lead, Muted } from "@/components/ui-shared/Typography";
import { ServiceShowcase } from "@/components/sections/ServiceShowcase";
import { BookOpen, Search, Clock, Users, Shield, Globe } from "lucide-react";

export default function ServicesPage() {
  const deepServices = [
    {
      title: "Research Assistance",
      desc: "Our librarians offer one-on-one sessions to help you navigate our physical and digital archives.",
      icon: Search
    },
    {
      title: "Digital Preservation",
      desc: "We provide high-resolution scanning services for rare documents and personal family archives.",
      icon: Shield
    },
    {
      title: "Silent Study Rooms",
      desc: "Private, noise-controlled rooms available for booking by students and independent researchers.",
      icon: Clock
    },
    {
      title: "Inter-Library Loans",
      desc: "Access volumes from our partner institutions worldwide through our global network.",
      icon: Globe
    }
  ];

  return (
    <div className="pt-20">
      <Section background="muted" className="border-b">
        <div className="max-w-4xl mx-auto text-center">
          <Small className="text-accent uppercase tracking-[0.4em] font-bold mb-4 block">
            Our Offerings
          </Small>
          <H1 className="mb-6">Beyond the Bookshelf</H1>
          <Lead className="max-w-2xl mx-auto italic">
            Discover the comprehensive academic and community services that make 
            BookSphere a center for lifelong learning.
          </Lead>
        </div>
      </Section>

      <ServiceShowcase />

      <Section background="default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=715&auto=format&fit=crop" 
              alt="Research Lab" 
              className="object-cover w-full h-full grayscale"
            />
            <div className="absolute inset-0 bg-accent/10 pointer-events-none" />
          </div>
          <div className="space-y-8">
            <H2>Academic Infrastructure</H2>
            <div className="space-y-12">
              {deepServices.map((s, i) => (
                <div key={i} className="flex gap-6">
                  <div className="shrink-0">
                    <s.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm tracking-widest uppercase mb-2">{s.title}</h4>
                    <Muted className="leading-relaxed">{s.desc}</Muted>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section background="accent" className="text-center">
        <div className="max-w-2xl mx-auto">
          <H2>Become a Member</H2>
          <Lead className="mb-8">
            Unlock the full potential of BookSphere with our tiered membership programs.
          </Lead>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 border border-primary/20 bg-background/50 hover:bg-background transition-colors">
              <div className="text-xs font-bold tracking-widest mb-2 opacity-50">STANDARD</div>
              <div className="text-2xl font-serif mb-4">BookSphere Card</div>
              <ul className="text-xs text-muted-foreground space-y-2 mb-6 text-left list-disc list-inside">
                <li>Borrow up to 5 books</li>
                <li>Access to digital archive</li>
                <li>Monthly newsletter</li>
              </ul>
              <div className="text-accent font-bold tracking-widest text-[10px]">APPLY NOW</div>
            </div>
            <div className="p-6 border border-accent bg-background/80 hover:bg-background transition-colors shadow-lg">
              <div className="text-xs font-bold tracking-widest mb-2 text-accent">PREMIUM</div>
              <div className="text-2xl font-serif mb-4">Scholar's Circle</div>
              <ul className="text-xs text-muted-foreground space-y-2 mb-6 text-left list-disc list-inside">
                <li>Unlimited borrowing</li>
                <li>Private room booking</li>
                <li>Invitations to rare openings</li>
              </ul>
              <div className="text-primary font-bold tracking-widest text-[10px]">INQUIRE FOR MEMBERSHIP</div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
