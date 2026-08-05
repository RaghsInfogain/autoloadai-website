"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <button 
      onClick={() => setIsDark(!isDark)}
      className="flex items-center gap-2 px-3 py-2 rounded-xl border border-custom transition-all bg-custom-card hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      {isDark ? (
        <><Sun size={16} className="text-yellow-400" /> <span className="text-xs text-white">Light Mode</span></>
      ) : (
        <><Moon size={16} className="text-blue-500" /> <span className="text-xs text-gray-800">Dark Mode</span></>
      )}
    </button>
  );
}