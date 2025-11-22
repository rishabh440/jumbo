"use client";

import { useStore } from "@/store/useStore";
import { getInitials } from "@/lib/utils";
import * as Switch from "@radix-ui/react-switch";
import Link from "next/link";

export default function Navbar() {
  const { isDarkMode, toggleDarkMode, loggedInUser } = useStore();

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
              User Management
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {isDarkMode ? "🌙" : "☀️"}
              </span>
              <Switch.Root
                checked={isDarkMode}
                onCheckedChange={toggleDarkMode}
                className="w-11 h-6 bg-gray-300 dark:bg-gray-700 rounded-full relative shadow-inner data-[state=checked]:bg-blue-600 transition-colors cursor-pointer"
              >
                <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-md transition-transform translate-x-0.5 data-[state=checked]:translate-x-[22px]" />
              </Switch.Root>
            </div>

            {/* User Info */}
            {loggedInUser && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-medium">
                  {getInitials(loggedInUser.name)}
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white hidden sm:block">
                  {loggedInUser.name}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
