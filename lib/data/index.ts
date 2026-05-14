export interface Book {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  genre: string;
  description: string;
  publishedYear: number;
  featured?: boolean;
}

export const books: Book[] = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
    genre: "Classic",
    description: "A story of ambition, love, and the pursuit of the American Dream in the 1920s.",
    publishedYear: 1925,
    featured: true,
  },
  {
    id: "2",
    title: "1984",
    author: "George Orwell",
    coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400",
    genre: "Dystopian",
    description: "A chilling exploration of a totalitarian future where freedom of thought is suppressed.",
    publishedYear: 1949,
    featured: true,
  },
  {
    id: "3",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400",
    genre: "Classic",
    description: "A moving tale of racial injustice and the loss of innocence in the American South.",
    publishedYear: 1960,
    featured: true,
  },
  {
    id: "4",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    coverImage: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=400",
    genre: "Fantasy",
    description: "Bilbo Baggins, a hobbit, is swept into an epic quest to reclaim a stolen treasure.",
    publishedYear: 1937,
  },
  {
    id: "5",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    coverImage: "https://images.unsplash.com/photo-1763768861268-cb6b54173dbf?q=80&w=736&auto=format&fit=crop",
    genre: "Romance",
    description: "A witty exploration of manners, marriage, and misunderstandings in 19th-century England.",
    publishedYear: 1813,
  },
  {
    id: "6",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400",
    genre: "Classic",
    description: "A teenager's journey through New York City as he struggles with the phoniness of the adult world.",
    publishedYear: 1951,
  },
  {
    id: "7",
    title: "Brave New World",
    author: "Aldous Huxley",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400",
    genre: "Dystopian",
    description: "A search for meaning in a technologically advanced but soulless future.",
    publishedYear: 1932,
    featured: true,
  },
  {
    id: "8",
    title: "The Odyssey",
    author: "Homer",
    coverImage: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?auto=format&fit=crop&q=80&w=400",
    genre: "Classic",
    description: "The epic journey of Odysseus returning home from the Trojan War.",
    publishedYear: -800,
  }
];

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  image: string;
}

export const events: Event[] = [
  {
    id: "1",
    title: "Evening Poetry Reading",
    date: "May 20, 2026",
    time: "6:00 PM - 8:00 PM",
    location: "Main Hall",
    description: "Join us for an intimate evening of poetry readings by local authors.",
    category: "Literary",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "2",
    title: "Children's Story Hour",
    date: "Every Saturday",
    time: "10:00 AM - 11:00 AM",
    location: "Kids Section",
    description: "A fun-filled hour of storytelling and activities for children aged 3-8.",
    category: "Children",
    image: "https://images.unsplash.com/photo-1705660800046-2113f479369a?q=80&w=1470&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "History of BookSphere Seminar",
    date: "June 5, 2026",
    time: "2:00 PM - 4:00 PM",
    location: "Lecture Room A",
    description: "Explore the fascinating history and architecture of our historic library.",
    category: "Educational",
    image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=400",
  }
];

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: "1",
    title: "Research Assistance",
    description: "Our librarians are available to help you find the resources you need for your projects.",
    icon: "search",
  },
  {
    id: "2",
    title: "Digital Archives",
    description: "Access thousands of digitized manuscripts, maps, and historical documents online.",
    icon: "database",
  },
  {
    id: "3",
    title: "Quiet Study Spaces",
    description: "Reserved areas for silent concentration and academic focus.",
    icon: "book-open",
  },
  {
    id: "4",
    title: "Community Events",
    description: "Regular workshops, readings, and cultural gatherings for all ages.",
    icon: "users",
  }
];

export const siteConfig = {
  name: "BookSphere",
  description: "A sanctuary for readers, researchers, and curious minds.",
  navItems: [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Catalog", href: "/catalog" },
    { title: "Services", href: "/services" },
    { title: "Events", href: "/events" },
    { title: "Gallery", href: "/gallery" },
    { title: "Contact", href: "/contact" },
  ],
  footerLinks: [
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms of Service", href: "/terms" },
    { title: "Membership", href: "/membership" },
  ],
  contact: {
    address: "123 Academic Way, Booktown, BK 54321",
    phone: "(555) 123-4567",
    email: "hello@BookSphere.lib",
    hours: [
      { days: "Monday - Friday", time: "9:00 AM - 8:00 PM" },
      { days: "Saturday", time: "10:00 AM - 6:00 PM" },
      { days: "Sunday", time: "Closed" },
    ]
  }
};
