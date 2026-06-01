"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Share2, ExternalLink } from "lucide-react";
import { INSTAGRAM_POSTS, INSTAGRAM_URL } from "@/lib/constants";

export default function InstagramFeed() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const colors = [
    "from-blue-400 to-blue-600",
    "from-purple-400 to-purple-600",
    "from-emerald-400 to-emerald-600",
    "from-orange-400 to-orange-600",
    "from-pink-400 to-pink-600",
    "from-indigo-400 to-indigo-600",
    "from-teal-400 to-teal-600",
    "from-amber-400 to-amber-600",
    "from-cyan-400 to-cyan-600",
  ];

  return (
    <section ref={ref} className="section-padding bg-[#f8fafc] dark:bg-[#0d1626]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Share2 size={22} className="text-[#E1306C]" />
            <span className="text-[#E1306C] font-bold text-sm">@srisaraswathiacademy</span>
          </div>
          <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
            Follow Our <span className="text-gradient">Daily Updates</span>
          </h2>
          <p className="text-[#64748b] dark:text-[#94a3b8]">
            Stay connected — achievements, campus life, results and more!
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-2 md:gap-4 max-w-3xl mx-auto mb-10">
          {INSTAGRAM_POSTS.map((post, i) => (
            <motion.a
              key={post.id}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Placeholder gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${colors[i % colors.length]}`} />

              {/* Content hint */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <p className="text-white/70 text-xs text-center font-medium leading-tight line-clamp-3">
                  {post.caption}
                </p>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#0B4F8C]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                <ExternalLink size={28} className="text-white" />
                <div className="flex items-center gap-1.5 text-white text-sm font-semibold">
                  <Heart size={16} className="fill-white" />
                  {post.likes}
                </div>
                <p className="text-white/80 text-xs px-3 text-center line-clamp-2">{post.caption}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white font-bold px-8 py-3.5 rounded-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <Share2 size={20} />
            Follow Us on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
