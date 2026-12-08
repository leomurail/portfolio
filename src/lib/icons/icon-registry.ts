import type { LucideIcon } from "lucide-react";
import {
  Award,
  BookOpen,
  Box,
  Briefcase,
  Brush,
  Camera,
  Code2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  Film,
  Folder,
  Gamepad2,
  Globe,
  Globe2,
  Heart,
  Layers,
  LayoutGrid,
  Lightbulb,
  Lock,
  Mail,
  Megaphone,
  MessageCircle,
  Monitor,
  Music,
  Palette,
  PenTool,
  Play,
  Rocket,
  Scissors,
  Send,
  Server,
  Share2,
  Shield,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Terminal,
  Tv,
  Video,
  Wrench,
  Zap,
} from "lucide-react";

export interface CustomIconDefinition {
  name: string;
  label: string;
  path: string;
}

export const CUSTOM_ICONS: CustomIconDefinition[] = [
  {
    name: "code-editing",
    label: "Développement Web",
    path: "/img/icons/white/code-editing.svg",
  },
  {
    name: "web-design",
    label: "Web Design",
    path: "/img/icons/white/web-design.svg",
  },
  {
    name: "print-design",
    label: "Design Print",
    path: "/img/icons/white/print-design.svg",
  },
  {
    name: "video-editing",
    label: "Montage Vidéo",
    path: "/img/icons/white/video-editing.svg",
  },
  {
    name: "instagram",
    label: "Instagram",
    path: "/img/icons/white/instagram.svg",
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    path: "/img/icons/white/linkedin.svg",
  },
  {
    name: "github",
    label: "GitHub",
    path: "/img/icons/white/github.svg",
  },
  {
    name: "facebook",
    label: "Facebook",
    path: "/img/icons/white/facebook.svg",
  },
  {
    name: "arrow",
    label: "Flèche",
    path: "/img/icons/white/arrow.svg",
  },
  {
    name: "eye",
    label: "Œil",
    path: "/img/icons/white/eye.svg",
  },
  {
    name: "plane",
    label: "Avion",
    path: "/img/icons/white/plane.svg",
  },
  {
    name: "plus",
    label: "Plus",
    path: "/img/icons/white/plus.svg",
  },
];

export const CUSTOM_ICON_MAP: Record<string, CustomIconDefinition> =
  Object.fromEntries(CUSTOM_ICONS.map((icon) => [icon.name, icon]));

export const LUCIDE_ICONS: Record<string, LucideIcon> = {
  Box,
  Sparkles,
  Cpu,
  Globe,
  Globe2,
  Tv,
  Play,
  Code2,
  Palette,
  Camera,
  Video,
  PenTool,
  Layers,
  LayoutGrid,
  Smartphone,
  Terminal,
  Database,
  Server,
  Wrench,
  Briefcase,
  Compass,
  Rocket,
  Star,
  Heart,
  Share2,
  Mail,
  Send,
  ExternalLink,
  Music,
  Gamepad2,
  Film,
  Megaphone,
  ShoppingBag,
  Award,
  BookOpen,
  Lightbulb,
  Zap,
  Shield,
  Lock,
  MessageCircle,
  Monitor,
  Scissors,
  Brush,
  Folder,
  FileText,
};

export const LUCIDE_ICON_NAMES = Object.keys(LUCIDE_ICONS);

export type ParsedIconValue =
  | { kind: "custom"; name: string; path: string }
  | { kind: "lucide"; name: string; component: LucideIcon }
  | null;

export function parseIconValue(
  value: string | null | undefined,
): ParsedIconValue {
  if (!value) return null;
  const trimmed = value.trim();
  if (trimmed.startsWith("custom:")) {
    const name = trimmed.slice("custom:".length);
    if (!Object.hasOwn(CUSTOM_ICON_MAP, name)) return null;
    const def = CUSTOM_ICON_MAP[name];
    return { kind: "custom", name, path: def.path };
  }
  if (trimmed.startsWith("lucide:")) {
    const name = trimmed.slice("lucide:".length);
    if (!Object.hasOwn(LUCIDE_ICONS, name)) return null;
    const component = LUCIDE_ICONS[name];
    return { kind: "lucide", name, component };
  }
  return null;
}

export function isValidIconValue(value: string): boolean {
  return parseIconValue(value) !== null;
}
