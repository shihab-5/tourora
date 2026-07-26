"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Clock,
  User,
  Search,
  ArrowRight,
  Tag,
  Loader2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface TBlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

const CATEGORIES = ["All", "Travel Tips", "Guides", "Budget Travel"];

export default function BlogPage() {
  const [posts, setPosts] = useState<TBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    async function loadBlogs() {
      try {
        const res = await fetch("/blogs.json");
        if (res.ok) {
          const data = await res.json();
          setPosts(data);
        }
      } catch (err) {
        console.error("Failed to load blog posts:", err);
      } finally {
        setLoading(false);
      }
    }
    loadBlogs();
  }, []);

  // Filter posts by search query and active category
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredPost = posts.find((p) => p.featured) || posts[0];

  return (
    <div className="w-full bg-zinc-950 min-h-screen text-white pt-36 pb-20 px-4">
      <div className="container max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-1.5 rounded-full border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="h-4 w-4" />
            <span>Travel Stories & Insights</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Explore the World Through Words
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg">
            Destination guides, insider packing hacks, and budget travel tips
            curated by our global team of adventurers.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-zinc-900/80 border border-zinc-800 p-4 rounded-2xl">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Category Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                    : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-400 mx-auto" />
            <p className="mt-3 text-zinc-400 text-sm">Loading blog posts...</p>
          </div>
        ) : (
          <>
            {/* Featured Post Card (Shows when 'All' category selected and no active search) */}
            {featuredPost && selectedCategory === "All" && !searchQuery && (
              <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 shadow-2xl grid md:grid-cols-12 gap-6 p-6">
                <div className="relative aspect-[16/10] md:aspect-auto md:col-span-7 rounded-2xl overflow-hidden min-h-[260px]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Featured
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col justify-between space-y-4 py-2">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                      <Tag className="h-3.5 w-3.5" />
                      <span>{featuredPost.category}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-white hover:text-emerald-400 transition-colors">
                      {featuredPost.title}
                    </h2>

                    <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-zinc-500" />
                        {featuredPost.author}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-zinc-500" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <Button className="w-full bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 text-white font-semibold rounded-xl">
                      <span>Read Full Story</span>
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Main Blog Cards Grid */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">Latest Articles</h3>

              {filteredPosts.length === 0 ? (
                <div className="py-16 text-center bg-zinc-900/40 border border-zinc-800/80 rounded-2xl">
                  <BookOpen className="h-10 w-10 text-zinc-600 mx-auto mb-3" />
                  <p className="text-zinc-400">
                    No stories found matching your criteria.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPosts.map((post) => (
                    <Card
                      key={post.id}
                      className="bg-zinc-900 border-zinc-800 text-white overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all shadow-xl group"
                    >
                      <div>
                        {/* Image Header */}
                        <div className="relative aspect-[16/10] w-full bg-zinc-950 overflow-hidden">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded-md">
                            {post.category}
                          </span>
                        </div>

                        {/* Content Body */}
                        <CardContent className="p-5 space-y-3">
                          <h4 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
                            {post.title}
                          </h4>

                          <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        </CardContent>
                      </div>

                      {/* Footer Info */}
                      <div className="p-5 pt-0 space-y-4">
                        <div className="flex items-center justify-between text-[11px] text-zinc-400 border-t border-zinc-800/80 pt-3">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3 text-zinc-500" />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-zinc-500" />
                            {post.readTime}
                          </span>
                        </div>

                        <Button
                          variant="outline"
                          className="w-full border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-xl text-xs font-semibold"
                        >
                          Read Article
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}