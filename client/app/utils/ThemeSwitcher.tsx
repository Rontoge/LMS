
'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { BiSun, BiMoon } from 'react-icons/bi';

export const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`
        group relative isolate flex h-11 w-11
        items-center justify-center overflow-hidden
        rounded-2xl border backdrop-blur-xl

        transition-all duration-500 ease-out
        hover:-translate-y-0.5 hover:scale-105
        active:scale-95

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#37a39a]
        focus-visible:ring-offset-2

        motion-reduce:transition-none

        ${
          isDark
            ? 'border-white/[0.08] bg-white/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.25)]'
            : 'border-gray-200/80 bg-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)]'
        }
      `}
    >
      {/* Animated background */}
      <span
        className={`
          absolute inset-0 -z-10 rounded-2xl
          transition-all duration-500
          ${
            isDark
              ? 'bg-gradient-to-br from-[#37a39a]/20 via-transparent to-transparent opacity-100'
              : 'bg-gradient-to-br from-[#37a39a]/10 via-white to-white opacity-100'
          }
        `}
      />

      {/* Hover glow */}
      <span
        className="
          absolute inset-0 -z-10 rounded-2xl
          bg-[#37a39a]/10 opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Moon */}
      <BiMoon
        size={25}
        className={`
          absolute text-[#37a39a]
          transition-all duration-500 ease-in-out
          ${
            isDark
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-50 opacity-0'
          }
        `}
      />

      {/* Sun */}
      <BiSun
        size={25}
        className={`
          absolute text-amber-500
          transition-all duration-500 ease-in-out
          ${
            isDark
              ? 'rotate-90 scale-50 opacity-0'
              : 'rotate-0 scale-100 opacity-100'
          }
        `}
      />

      {/* Bottom accent */}
      <span
        className={`
          absolute bottom-0 h-[2px] w-5 rounded-full
          bg-[#37a39a]
          transition-all duration-500
          group-hover:w-8
          ${isDark ? 'opacity-100' : 'opacity-60'}
        `}
      />
    </button>
  );
};
