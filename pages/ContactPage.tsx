
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../hooks/useAppData';
import { ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { LOGO_URL } from '../assets/logo';

export default function ContactPage() {
  const { setData } = useAppData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please fill out all fields.');
      return;
    }
    
    const newSubmission = {
      id: `sub_${new Date().getTime()}`,
      name,
      email,
      message,
      submittedAt: new Date().toISOString(),
    };

    setData(prevData => ({
      ...prevData,
      contactSubmissions: [...prevData.contactSubmissions, newSubmission],
    }));

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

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
          <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="text-blue-200 text-lg mt-2">We'd love to hear from you!</p>
        </header>

        <main className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-8">
          {submitted ? (
            <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold">Thank You!</h2>
                <p className="text-blue-200 mt-2">Your message has been sent successfully. We'll get back to you soon.</p>
                <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    Send Another Message
                </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-blue-200 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-blue-200 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-blue-200 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <button 
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#246bef] hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}