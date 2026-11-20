"use client";

import { IconButton } from "@chakra-ui/react";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";
import { useColorMode, type PreferredColorMode } from "~/components/ui/theme/color-mode";

const MODE_ORDER: PreferredColorMode[] = ["light", "dark", "system"];

const MODE_META: Record<PreferredColorMode, { icon: typeof LuSun; label: string }> = {
   light: { icon: LuSun, label: "Light" },
   dark: { icon: LuMoon, label: "Dark" },
   system: { icon: LuMonitor, label: "System" },
};

/** Generic color-mode toggle cycling light → dark → system. */
export default function ThemeSwitcher() {
   const { preferredColorMode, setPreferredColorMode } = useColorMode();

   const current = MODE_META[preferredColorMode];
   const nextMode =
      MODE_ORDER[(MODE_ORDER.indexOf(preferredColorMode) + 1) % MODE_ORDER.length];
   const next = MODE_META[nextMode];
   const CurrentIcon = current.icon;

   return (
      <IconButton
         onClick={() => setPreferredColorMode(nextMode)}
         aria-label={`Theme: ${current.label}. Switch to ${next.label}`}
         variant="ghost"
         size="sm"
         color="fg"
         _hover={{ opacity: 0.7 }}
         transition="all 0.2s ease"
         title={`Theme: ${current.label} (click for ${next.label})`}
      >
         <CurrentIcon size={18} aria-hidden />
      </IconButton>
   );
}
