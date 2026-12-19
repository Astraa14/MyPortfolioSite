import { motion } from 'motion/react';
import { Mail, Send, Github, Linkedin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { apiUrl } from '@/lib/api';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setServerMessage('');
    setFieldErrors({});

    try {
      const res = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setServerMessage(data.message ?? "Message sent! I'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
        setWebsite('');
      } else if (res.status === 422 && data.fields) {
        setFieldErrors(data.fields);
        setStatus('error');
        setServerMessage(data.error ?? 'Please fix the errors below.');
      } else {
        setStatus('error');
        setServerMessage(data.error ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setServerMessage('Unable to reach the server. Please check your connection.');
    }
  };

  const isLoading = status === 'loading';

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">Get in Touch</h2>
        <p className="text-muted font-medium">
          Whether it&apos;s security tooling, AI/MCP automation, full-stack web, or firmware — let&apos;s talk
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card p-8 rounded-none border border-border relative overflow-hidden"
        >
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-20 text-center gap-6">
              <div className="w-20 h-20 rounded-full bg-foreground/5 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">Message Sent!</h3>
                <p className="text-muted max-w-xs mx-auto">{serverMessage}</p>
              </div>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="px-8 py-3 bg-foreground text-background rounded-none font-bold transition-all hover:scale-105"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="absolute left-[-9999px] w-px h-px opacity-0 pointer-events-none"
              />
              {status === 'error' && !Object.keys(fieldErrors).length && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-none text-red-500 text-sm flex gap-2">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  {serverMessage}
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-xs font-black uppercase tracking-widest text-foreground ml-4">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                   className="w-full px-6 py-4 bg-foreground/5 border-2 border-transparent rounded-none focus:bg-background focus:border-foreground transition-all outline-none font-bold text-foreground placeholder:text-muted/50"
                 />
                 {fieldErrors.name && (
                  <p className="text-[10px] text-red-500 font-bold ml-4 uppercase">{fieldErrors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-xs font-black uppercase tracking-widest text-foreground ml-4">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                   className="w-full px-6 py-4 bg-foreground/5 border-2 border-transparent rounded-none focus:bg-background focus:border-foreground transition-all outline-none font-bold text-foreground placeholder:text-muted/50"
                 />
                 {fieldErrors.email && (
                  <p className="text-[10px] text-red-500 font-bold ml-4 uppercase">{fieldErrors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-xs font-black uppercase tracking-widest text-foreground ml-4">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell me about your project..."
                   className="w-full px-6 py-4 bg-foreground/5 border-2 border-transparent rounded-none focus:bg-background focus:border-foreground transition-all outline-none font-bold text-foreground placeholder:text-muted/50 resize-none"
                />
                {fieldErrors.message && (
                  <p className="text-[10px] text-red-500 font-bold ml-4 uppercase">{fieldErrors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 bg-foreground text-background rounded-none font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                {isLoading ? 'Sending...' : 'Send a Message'}
              </button>
            </form>
          )}
        </motion.div>

        <div className="space-y-12 py-8 lg:pl-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground">Let's connect</h3>
            <p className="text-muted leading-relaxed">
              I'm always interested in hearing about new projects, especially those that bridge hardware and
              software. Response time: Usually within 24–48 hours.
            </p>

            <a href="mailto:ceejaycatapang14@gmail.com" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-none bg-foreground/5 flex items-center justify-center border border-border group-hover:border-foreground transition-all">
                <Mail className="w-5 h-5 text-foreground" />
              </div>
              <span className="font-bold text-foreground group-hover:underline underline-offset-4 transition-all">
                ceejaycatapang14@gmail.com
              </span>
            </a>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-widest text-foreground">Social Networks</h4>
            <div className="flex gap-4">
              {[
                { icon: Github, href: 'https://github.com/Astraa14', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-14 h-14 rounded-none bg-card border border-border flex items-center justify-center text-muted hover:text-foreground hover:border-foreground hover:scale-110 transition-all"
                >
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
