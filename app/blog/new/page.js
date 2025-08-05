"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewPostPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    thumbnail: null,
  });
  const [previewUrl, setPreviewUrl] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, thumbnail: file });
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: Implement actual post creation logic here
    console.log("Creating new post:", formData);
    // For now, just redirect to home
    router.push("/");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link href="/" className="inline-block">
        <Button variant="ghost" className="mb-8 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Button>
      </Link>

      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-4">Create New Post</h1>
          <p className="text-muted-foreground">
            Share your thoughts and insights with the community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium mb-2">
                Post Title
              </label>
              <Input
                id="title"
                type="text"
                required
                placeholder="Enter your post title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            <div>
              <label
                htmlFor="excerpt"
                className="block text-sm font-medium mb-2"
              >
                Excerpt
              </label>
              <textarea
                id="excerpt"
                required
                placeholder="Write a brief summary of your post"
                value={formData.excerpt}
                onChange={(e) =>
                  setFormData({ ...formData, excerpt: e.target.value })
                }
                className="w-full min-h-[100px] px-3 py-2 rounded-md border bg-background text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="content"
                className="block text-sm font-medium mb-2"
              >
                Content
              </label>
              <textarea
                id="content"
                required
                placeholder="Write your post content"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                className="w-full min-h-[400px] px-3 py-2 rounded-md border bg-background text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="thumbnail"
                className="block text-sm font-medium mb-2"
              >
                Thumbnail Image
              </label>
              <div className="space-y-4">
                {previewUrl && (
                  <div className="relative w-full h-[200px] rounded-lg overflow-hidden">
                    <Image
                      src={previewUrl}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <Input
                  id="thumbnail"
                  type="file"
                  accept="image/*"
                  required
                  onChange={handleImageChange}
                  className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/")}
              >
                Cancel
              </Button>
              <Button type="submit">Publish Post</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
