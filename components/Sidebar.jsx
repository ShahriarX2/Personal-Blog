"use client";

import Link from "next/link";
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
  SidebarFooter,
  SidebarContent,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  FaHome,
  FaBlog,
  FaUser,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaSearch,
} from "react-icons/fa";

const items = [
  { label: "Home", icon: <FaHome className="text-lg" />, href: "/" },
  { label: "Blog", icon: <FaBlog className="text-lg" />, href: "/blog" },
  { label: "About", icon: <FaUser className="text-lg" />, href: "/about" },
  {
    label: "Contact",
    icon: <FaEnvelope className="text-lg" />,
    href: "/contact",
  },
];

const socialItems = [
  { icon: <FaGithub className="text-lg" />, href: "#" },
  { icon: <FaLinkedin className="text-lg" />, href: "#" },
  { icon: <FaTwitter className="text-lg" />, href: "#" },
];

const recentPosts = [
  { title: "Getting Started with Next.js", href: "#" },
  { title: "A Guide to Tailwind CSS", href: "#" },
  { title: "Building a Blog with shadcn/ui", href: "#" },
  { title: "State Management in React", href: "#" },
  { title: "Deploying on Vercel", href: "#" },
];

const categories = [
  { name: "Web Development", count: 12 },
  { name: "JavaScript", count: 8 },
  { name: "React", count: 5 },
  { name: "CSS", count: 7 },
  { name: "Next.js", count: 3 },
];

const SidebarComponent = () => {
  const { state, toggleSidebar } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex items-center justify-center">
        <img
          src="/profile.jpg"
          alt="Your Name"
          className={`rounded-full mb-2 ${
            collapsed ? "w-10 h-10" : "w-16 h-16"
          }`}
        />
        {!collapsed && (
          <div className="ml-4">
            <span className="font-semibold text-center block text-lg">
              Shahriar Hossen
            </span>
            <span className="text-sm text-gray-500 text-center block">
              Web Developer & Blogger
            </span>
          </div>
        )}
      </SidebarHeader>
      {!collapsed && <SidebarSeparator />}
      <div className={`p-4 flex items-center justify-center`}>
        {collapsed ? (
          <Button variant="ghost" size="icon" onClick={toggleSidebar}>
            <FaSearch />
          </Button>
        ) : (
          <Input placeholder="Search..." />
        )}
      </div>
      {!collapsed && <SidebarSeparator />}
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem
            key={item.label}
            className="flex items-center justify-center"
          >
            <SidebarMenuButton asChild>
              <Link href={item.href} className="flex items-center gap-2 w-full">
                {item.icon}
                <span className={`${collapsed ? "hidden" : ""} text-base`}>
                  {item.label}
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      {!collapsed && <SidebarSeparator />}
      <SidebarContent>
        {!collapsed && (
          <div className="p-4">
            <h3 className="font-semibold mb-2 text-base">Categories</h3>
            <ul>
              {categories.map((category) => (
                <li
                  key={category.name}
                  className="flex justify-between items-center mb-1"
                >
                  <a href="#" className="text-base hover:underline">
                    {category.name}
                  </a>
                  <span className="text-sm text-gray-500">
                    {category.count}
                  </span>
                </li>
              ))}
            </ul>
            <SidebarSeparator className="my-4" />
            <h3 className="font-semibold mb-2 text-base">Recent Posts</h3>
            <ul>
              {recentPosts.map((post) => (
                <li key={post.title} className="mb-1">
                  <a href={post.href} className="text-base hover:underline">
                    {post.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </SidebarContent>
      {!collapsed && <SidebarSeparator />}
      <SidebarFooter>
        {collapsed ? (
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="flex flex-col items-center gap-2">
              {socialItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {item.icon}
                </a>
              ))}
            </div>
            <ThemeToggle />
            <SidebarTrigger onClick={toggleSidebar} />
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-around">
              {socialItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {item.icon}
                </a>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <ThemeToggle />
              <SidebarTrigger onClick={toggleSidebar} />
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
};

export default SidebarComponent;
