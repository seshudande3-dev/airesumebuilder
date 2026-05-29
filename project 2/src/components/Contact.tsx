import { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <MessageSquare className="w-4 h-4" />
            Get in Touch
          </div>
          <h2 className="section-title">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Have questions about EMI calculations or need help? We're here to assist you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="card-base p-8 animate-slide-in-left">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 animate-scale-in">
                <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Message Sent!</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-base"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-base"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="input-base resize-none"
                    placeholder="How can we help?"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="space-y-6 animate-slide-in-right">
            <div className="card-base card-hover p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">Email Us</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">support@emicalc.com</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">We respond within 24 hours</p>
                </div>
              </div>
            </div>

            <div className="card-base card-hover p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">Live Chat</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Available Mon-Fri, 9am-6pm</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Get instant answers to your queries</p>
                </div>
              </div>
            </div>

            <div className="card-base p-6 bg-gradient-to-br from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-900 border-0">
              <h4 className="font-bold text-white mb-2">Quick Tip</h4>
              <p className="text-sm text-primary-100 leading-relaxed">
                Making even a small extra payment each month can significantly reduce your total interest and shorten your loan tenure. Use our calculator to see the impact!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
