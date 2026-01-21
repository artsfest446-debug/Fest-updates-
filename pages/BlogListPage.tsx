
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../hooks/useAppData';
import { ArrowLeft, Rss } from 'lucide-react';
import { LOGO_URL } from '../assets/logo';

export default function BlogListPage() {
  const { data } = useAppData();
  const sortedPosts = [...data.blogPosts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#224481] to-[#1a356a] text-white">
      <div 
        className="absolute inset-0 bg-no-repeat bg-center opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `url(${LOGO_URL})`, backgroundSize: '500px 500px', mixBlendMode: 'overlay' }}
      ></div>
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-blue-300 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Home
        </Link>
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold flex items-center justify-center gap-4">
            <Rss /> Blog
          </h1>
          <p className="text-blue-200 text-lg mt-2">Latest News & Updates</p>
        </header>

        <main className="max-w-3xl mx-auto">
          {sortedPosts.length > 0 ? (
            <div className="space-y-6">
              {sortedPosts.map(post => (
                <Link to={`/blog/${post.id}`} key={post.id} className="block">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-colors duration-300 cursor-pointer">
                    <h2 className="text-2xl font-bold text-blue-200">{post.title}</h2>
                    <p className="text-sm text-blue-300 mt-1">
                      Posted on {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                    <p className="mt-4 text-blue-100 opacity-80 line-clamp-3">
                      {post.content}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center bg-white/10 backdrop-blur-md rounded-xl p-8">
              <h2 className="text-2xl font-semibold">No Posts Yet</h2>
              <p className="mt-2 text-blue-200">Check back later for news and updates!</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}