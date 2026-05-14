import React from "react";
import { Section } from "@/components/ui-shared/Section";
import { H1, H2, Small, Lead, Muted } from "@/components/ui-shared/Typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Section background="muted" className="border-b">
        <div className="max-w-4xl mx-auto text-center">
          <Small className="text-accent uppercase tracking-[0.4em] font-bold mb-4 block">
            Get in Touch
          </Small>
          <H1 className="mb-6">Connect with Us</H1>
          <Lead className="max-w-2xl mx-auto italic opacity-80">
            Have a question about our collections or membership? 
            Our librarians are here to assist you.
          </Lead>
        </div>
      </Section>

      <Section background="default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <H2 className="mb-10">Send an Inquiry</H2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[10px] uppercase tracking-widest font-bold">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="rounded-none border-primary/20 bg-transparent focus:border-accent transition-colors" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="rounded-none border-primary/20 bg-transparent focus:border-accent transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-[10px] uppercase tracking-widest font-bold">Subject</Label>
                <Input id="subject" placeholder="General Inquiry" className="rounded-none border-primary/20 bg-transparent focus:border-accent transition-colors" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-[10px] uppercase tracking-widest font-bold">Message</Label>
                <Textarea id="message" placeholder="How can we help you?" className="rounded-none border-primary/20 bg-transparent focus:border-accent transition-colors min-h-[150px]" />
              </div>
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-primary font-bold rounded-none tracking-widest">
                SEND MESSAGE
              </Button>
            </form>
          </div>

          <div className="space-y-12">
            <div>
              <H2 className="mb-6">Contact Details</H2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-none flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[10px] uppercase tracking-widest mb-1">Our Location</h5>
                    <Muted className="text-sm">{siteConfig.contact.address}</Muted>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-none flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[10px] uppercase tracking-widest mb-1">Phone Number</h5>
                    <Muted className="text-sm">{siteConfig.contact.phone}</Muted>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-none flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[10px] uppercase tracking-widest mb-1">Direct Email</h5>
                    <Muted className="text-sm">{siteConfig.contact.email}</Muted>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <H2 className="mb-6">Opening Hours</H2>
              <div className="bg-muted p-8 border border-border/50">
                <ul className="space-y-4 font-serif">
                  {siteConfig.contact.hours.map((item, index) => (
                    <li key={index} className="flex justify-between border-b border-primary/10 pb-2 last:border-0 last:pb-0">
                      <span className="text-muted-foreground">{item.days}</span>
                      <span className="font-bold">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
