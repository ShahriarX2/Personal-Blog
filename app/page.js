"use client";

import MainContent from "@/components/MainContent";

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <div className="container mx-auto px-4 py-10">
        <div className="animate-fade-in">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <MainContent />
          </div>
        </div>
      </div>
    </div>
  );
}
