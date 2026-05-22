import { Instagram, Facebook, Youtube, Send, Twitter, Linkedin, Music2 } from "lucide-react";
import type { Platform } from "@/lib/types";

const MAP: Record<Platform, { Icon: React.ComponentType<{ className?: string }>; label: string }> =
  {
    instagram: { Icon: Instagram, label: "Instagram" },
    facebook: { Icon: Facebook, label: "Facebook" },
    tiktok: { Icon: Music2, label: "TikTok" },
    youtube: { Icon: Youtube, label: "YouTube" },
    telegram: { Icon: Send, label: "Telegram" },
    x: { Icon: Twitter, label: "X" },
    linkedin: { Icon: Linkedin, label: "LinkedIn" },
  };

export function PlatformIcon({ platform, className }: { platform: Platform; className?: string }) {
  const { Icon } = MAP[platform];
  return <Icon className={className} />;
}

export function platformLabel(p: Platform) {
  return MAP[p].label;
}
