import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/data";
import { BookOpen, MapPin, Phone, Mail } from "lucide-react";
import { Muted, Small } from "@/components/ui-shared/Typography";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <BookOpen className="h-6 w-6 text-accent" />
              <span className="text-xl font-serif font-bold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <Muted className="text-primary-foreground/70 mb-6">
              {siteConfig.description}
            </Muted>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-accent">Navigation</h4>
            <ul className="space-y-4">
              {siteConfig.navItems.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-accent">Visit Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-primary-foreground/70">
                <MapPin className="h-5 w-5 text-accent shrink-0" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-primary-foreground/70">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-primary-foreground/70">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-accent">Hours</h4>
            <ul className="space-y-3">
              {siteConfig.contact.hours.map((item, index) => (
                <li key={index} className="flex justify-between text-sm">
                  <span className="text-primary-foreground/50">{item.days}</span>
                  <span className="text-primary-foreground/80 font-medium">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <Small className="text-primary-foreground/50">
            © {new Date().getFullYear()} {siteConfig.name} Library. All rights reserved.
          </Small>
          <div className="flex space-x-6">
            {siteConfig.footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-primary-foreground/50 hover:text-accent transition-colors"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
