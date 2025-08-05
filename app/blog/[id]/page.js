"use client";

import { blogPosts } from "@/data/blog-posts";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use } from "react";
import { ScrollProgress } from "@/components/animate-ui/components/scroll-progress";

export default function BlogPost({ params }) {
  const router = useRouter();
  const unwrappedParams = use(params);
  const post = blogPosts.find((p) => p.id === unwrappedParams.id);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div className="absolute inset-0">
      <ScrollProgress progressProps={{ className: "absolute" }}>
        <article className="max-w-4xl mx-auto px-4 py-8">
          <Link href="/" className="inline-block">
            <Button variant="ghost" className="mb-8 flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Button>
          </Link>

          <div className="relative w-full h-[400px] mb-8">
            <Image
              src={post.thumbnail}
              alt={post.title}
              fill
              className="object-cover rounded-xl"
              priority
            />
          </div>

          <div className="prose prose-xl dark:prose-invert max-w-none">
            <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center gap-4 text-muted-foreground mb-8">
              <span>August 2, 2025</span>
              <span>·</span>
              <span>5 min read</span>
            </div>
            <p className="text-lg leading-relaxed">{post.content}</p>
          </div>
        </article>
      </ScrollProgress>
    </div>
  );
}
