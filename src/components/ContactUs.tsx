import React, { useState } from 'react';
import { MapPin, Mail, Phone, Globe, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all the required fields.');
      return;
    }
    
    setIsSubmitting(true);
    setError('');

    // Simulate standard request processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', contact: '', email: '', message: '' });
      
      // Auto reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1200);
  };

  return (
    <section 
      id="contact-us-section" 
      className="relative bg-white dark:bg-slate-950 text-gray-800 dark:text-slate-100 py-24 px-4 md:px-8 font-sans overflow-hidden border-t border-b border-gray-100 dark:border-slate-900 shadow-sm transition-colors duration-300"
    >
      {/* Decorative premium elements */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[#d4af37]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-50 dark:bg-blue-950/10 blur-[180px] rounded-full pointer-events-none" />
      
      {/* Tiny repeating subtle grid pattern details */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,58,138,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,58,138,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Decorative Luxury school crest detail or heading wrapper */}
        <div className="text-center mb-16">
          <span className="text-[#d4af37] text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
            ESTABLISHED IN EXCELLENCE
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#112255] via-[#1E3A8A] to-[#112255] dark:from-white dark:via-slate-200 dark:to-white mb-4 tracking-tight">
            CONNECT WITH US
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto rounded-full" />
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Map Block */}
          <div className="lg:col-span-5 flex flex-col h-full">
            
            {/* Embedded Google Map */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800 group min-h-[400px] lg:h-full flex-grow">
              <iframe
                title="Kakatiya Vidyaniketan Location Map"
                src="https://maps.google.com/maps?q=Kakatiya%20Vidyaniketan,%20OPP:%20Kethireddy%20Colony,%20N%20S%20Gate%20Rd,%20Dharmavaram,%20Andhra%20Pradesh%20515651&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-none filter contrast-[1.1] saturate-[0.9]"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-2 border border-[#d4af37]/30 dark:border-slate-800 rounded-xl flex items-center gap-2 pointer-events-none shadow-md">
                <MapPin className="text-[#1E3A8A] dark:text-[#d4af37] w-4 h-4 shrink-0" />
                <span className="text-xs font-medium text-[#112255] dark:text-slate-100 truncate">Opposite Kethireddy Colony, Dharmavaram</span>
              </div>
            </div>

          </div>

          {/* Right Side: Contact Form Module */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-8 md:p-10 shadow-xl relative transition-colors duration-300">
              
              <div className="mb-8">
                <span className="text-xs text-amber-600 dark:text-[#d4af37] font-semibold tracking-widest uppercase mb-1 block font-mono">
                  CORRESPONDENCE
                </span>
                <div className="relative inline-block">
                  <h3 className="text-3xl font-display font-semibold text-[#112255] dark:text-white mb-2 pb-1">
                    Get in Touch
                  </h3>
                  <div className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[#d4af37]" />
                </div>
                <p className="text-gray-600 dark:text-slate-300 text-sm mt-3 font-sans leading-relaxed">
                  Have questions about admissions, academics, or facilities? Please fill out the form below, and our institutional representative will connect with you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {error && (
                  <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-800 dark:text-red-300 rounded-xl text-sm font-medium">
                    {error}
                  </div>
                )}

                {isSuccess && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 rounded-xl text-sm flex items-center gap-3 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#16a34a] shrink-0" />
                    <span>Thank you! Your message has been sent successfully. We will contact you soon.</span>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#d4af37] ml-1">
                      Institutional Name <span className="text-amber-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. parent name, agency, applicant"
                      required
                      className="w-full bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1E3A8A] dark:focus:border-[#d4af37] focus:ring-1 focus:ring-[#1E3A8A] transition-all text-[#112255] dark:text-white placeholder-gray-450"
                    />
                  </div>

                  {/* Contact number field */}
                  <div className="space-y-2">
                    <label htmlFor="contact-phone" className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#d4af37] ml-1">
                      Contact Number <span className="text-amber-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="contact"
                      value={formData.contact}
                      onChange={handleChange}
                      placeholder="WhatsApp or Mobile"
                      required
                      className="w-full bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1E3A8A] dark:focus:border-[#d4af37] focus:ring-1 focus:ring-[#1E3A8A] transition-all text-[#112255] dark:text-white placeholder-gray-450"
                    />
                  </div>
                </div>

                {/* Email address field */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#d4af37] ml-1">
                    Email Address <span className="text-amber-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Institutional Email Address"
                    required
                    className="w-full bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1E3A8A] dark:focus:border-[#d4af37] focus:ring-1 focus:ring-[#1E3A8A] transition-all text-[#112255] dark:text-white placeholder-gray-450"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#d4af37] ml-1">
                    Message <span className="text-amber-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we assist you today?"
                    required
                    className="w-full bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1E3A8A] dark:focus:border-[#d4af37] focus:ring-1 focus:ring-[#1E3A8A] transition-all text-[#112255] dark:text-white placeholder-gray-450 resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-10 py-4 bg-gradient-to-r from-[#d4af37] to-amber-500 hover:from-[#e5c048] hover:to-amber-600 text-[#1E3A8A] font-bold rounded-full shadow-lg hover:shadow-xl hover:shadow-[#d4af37]/10 transform active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#1E3A8A] border-t-transparent rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
