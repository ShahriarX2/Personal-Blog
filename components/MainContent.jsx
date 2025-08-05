"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { FireworksBackground } from "./animate-ui/backgrounds/fireworks";
import { Calendar, Clock, Tag } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const BlogPostCard = ({ post }) => (
  <Link href={`/blog/${post.id}`} className="block">
    <div className="p-4 flex flex-col border rounded-xl bg-background/60 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
      <div className="relative mb-4 h-48">
        <Image
          src={post.thumbnail}
          alt={post.title}
          fill
          className="object-cover rounded-lg"
        />
        <div className="absolute top-2 right-2 flex gap-2">
          <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs">
            <Clock className="w-3 h-3" />
            <span>5 min read</span>
          </div>
          <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs">
            <Calendar className="w-3 h-3" />
            <span>Aug 2, 2025</span>
          </div>
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
      <p className="text-muted-foreground mb-4 flex-grow">{post.excerpt}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-blue-500" />
          <span className="text-sm text-muted-foreground">Web Development</span>
        </div>
      </div>
    </div>
  </Link>
);

const MainContent = () => {
  const buttonVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
    hover: {
      scale: 1.05,
      y: -2,
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
      transition: { duration: 0.2, ease: "easeOut" },
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.1, ease: "easeIn" },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Hero Section */}
      <motion.div
        className="relative h-[500px] rounded-lg overflow-hidden bg-gradient-to-br from-background to-muted"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm">
          <FireworksBackground
            className="absolute inset-0 flex items-center justify-center rounded-xl opacity-50"
            population={1}
          />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
          <motion.h1
            className="text-5xl font-extrabold mb-4 leading-tight text-foreground"
            variants={textVariants}
          >
            Welcome to My Blog!
          </motion.h1>
          <motion.p
            className="text-xl mb-8 max-w-2xl mx-auto text-muted-foreground text-center"
            variants={textVariants}
          >
            Explore my thoughts, insights, and experiences on web development,
            technology, and more. Join me on this journey as I share practical
            tutorials, coding best practices, and my adventures in building
            modern web applications. Whether you're a beginner or an experienced
            developer, there's something here for everyone.
          </motion.p>
          <motion.div className="flex gap-4" variants={textVariants}>
            <motion.div
              custom={0}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Link href="/login">
                <Button
                  type="button"
                  size="lg"
                  variant="secondary"
                  className="shadow-md hover:shadow-lg transition-all duration-200"
                >
                  Login
                </Button>
              </Link>
            </motion.div>
            <motion.div
              custom={1}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Link href="/signup">
                <Button
                  type="button"
                  size="lg"
                  variant="default"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200"
                >
                  Sign Up
                </Button>
              </Link>
            </motion.div>
            <motion.div
              custom={2}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Link href="/blog/new">
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  className="shadow-md hover:shadow-lg transition-all duration-200"
                >
                  New Post
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Rest of your content */}
      <div
        id="blog-posts"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 scroll-mt-8"
      >
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="transition-transform duration-300 hover:scale-[1.02]"
          >
            <BlogPostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainContent;
