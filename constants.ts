import { Github, Linkedin, Facebook, Globe, Twitter, Coffee } from 'lucide-react';
import { Project, SocialLink } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Just Forr Fun",
    category: "AI Automation Agency",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    year: "2025",
    url: "https://example.com",
    description: "บริษัทรับทำเรื่อง AI Automation หรือที่ฝรั่งเรียกย่อๆ ว่า AAA (First & O partnership)."
  },
  {
    id: 2,
    title: "Dead Simple Productivity",
    category: "Facebook Page",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800",
    year: "2024",
    url: "https://facebook.com",
    description: "เพจ Facebook ที่เขียนเกี่ยวกับเรื่อง Productivity + AI."
  },
  {
    id: 3,
    title: "Onigiri Project",
    category: "F&B Business",
    image: "https://images.unsplash.com/photo-1598233775663-89822a573968?auto=format&fit=crop&q=80&w=800",
    year: "Est. 2018",
    url: "#",
    description: "ร้านข้าวปั้นของคุณแม่ ร้านเปิดมาได้ประมาณ 6 ปีแล้ว"
  },
  {
    id: 4,
    title: "Private OS",
    category: "Hardware/Security",
    image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=800",
    year: "Concept",
    url: "#",
    description: "โปรเจกต์รับทำ Bootable Usb (Want to do)."
  },
  {
    id: 5,
    title: "Frameworks Collection",
    category: "Directory",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    year: "Ongoing",
    url: "#",
    description: "Directory รวม Frameworks ต่างๆ ที่ได้เรียนรู้."
  },
  {
    id: 6,
    title: "Personal Blog",
    category: "Writing",
    image: "https://images.unsplash.com/photo-1499750310159-5b600aaf0378?auto=format&fit=crop&q=80&w=800",
    year: "Ongoing",
    url: "#",
    description: "พื้นที่รวบรวมบทความ เขียนเกี่ยวกับทุกอย่างที่สนใจ."
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Facebook", url: "#", icon: Facebook },
  { name: "Blog", url: "#", icon: Globe },
  { name: "LinkedIn", url: "#", icon: Linkedin },
  { name: "GitHub", url: "#", icon: Github },
];

export const SYSTEM_INSTRUCTION = `You are the AI Assistant for Guitar (Jakkrapat), living inside a Windows 95 Portfolio.
Guitar is a Digital Entrepreneur focusing on "Internet Income Streams" and AI Automation.
He believes in working smart to enjoy life (like soaking in an Onsen on a Monday morning).

Key Projects:
- Just Forr Fun: AI Automation Agency.
- Dead Simple Productivity: FB Page.
- Onigiri Project: Mom's rice ball shop.

Tone: Retro, helpful, slightly geeky but cool. Use emojis like 💾 💿 🕹️.
Speak in a mix of Thai and English if appropriate, matching Guitar's bilingual vibe.
`;
