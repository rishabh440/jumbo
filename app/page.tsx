"use client";

import Navbar from "@/components/Navbar";
import UserTable from "@/components/UserTable";
import ActivityLog from "@/components/ActivityLog";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col lg:flex-row">
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Users
            </h1>
            <UserTable />
          </div>
        </main>
        <aside className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto">
          <ActivityLog />
        </aside>
      </div>
    </div>
  );
}
