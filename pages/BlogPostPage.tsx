
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppData } from '../hooks/useAppData';
import { ArrowLeft, Calendar } from 'lucide-react';
import { LOGO_URL } from '../assets/logo';

export default function BlogPostPage() {
  const { postId } = useParams<{ postId: string }>();
  const { data } = useAppData();
  const post = data.blogPosts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#224481] to-[#1a356a] text-white p-4">
        <h2 className="text-2xl mb-4">Blog post not found.</h2>
        <Link to="/blog" className="bg-[#246bef] px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#224481] to-[#1a356a] text-white">
      <div 
        className="absolute inset-0 bg-no-repeat bg-center opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `url(${LOGO_URL})`, backgroundSize: '500px 500px', mixBlendMode: 'overlay' }}
      ></div>
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-blue-300 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Blog
        </Link>
        
        <main className="max-w-3xl mx-auto bg-white/5 backdrop-blur-xl rounded-xl p-6 md:p-10">
            <header className="text-center border-b border-white/20 pb-6 mb-6">
                <h1 className="text-3xl md:text-4xl font-bold">{post.title}</h1>
                <p className="text-blue-300 text-sm mt-3 flex items-center justify-center gap-2">
                    <Calendar size={14} /> Posted on {new Date(post.createdAt).toLocaleDateString()}
                </p>
            </header>
            
            <article className="prose prose-invert prose-lg max-w-none text-blue-100/90 whitespace-pre-wrap">
                {post.content}
            </article>
        </main>
      </div>
    </div>
  );
}