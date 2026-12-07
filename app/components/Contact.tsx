'use client';

import React, { useState, useEffect } from 'react';
import { Share2, User, Mail, MessageSquare, Send } from 'lucide-react';
import Swal from 'sweetalert2';
import AOS from 'aos';
import 'aos/dist/aos.css';
import axios from 'axios';
import SocialLinks from '../components/SocialLinks';
import Comments from '../components/Comments';
import ThemedGradient from './ThemedGradient';
import { useTheme } from "next-themes";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    Swal.fire({
      title: 'Sending message...',
      html: 'Please wait while we send your message.',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const formSubmitUrl = 'https://formsubmit.co/nino06jan@gmail.com';
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('email', formData.email);
      submitData.append('message', formData.message);
      submitData.append('_subject', 'New Message from Portfolio Website');
      submitData.append('_captcha', 'false');
      submitData.append('_template', 'table');

      await axios.post(formSubmitUrl, submitData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      Swal.fire({
        title: 'Succeed!',
        text: 'Your message has been sent successfully!',
        icon: 'success',
        confirmButtonColor: '#6366f1',
        timer: 2000,
        timerProgressBar: true,
      });

      setFormData({ name: '', email: '', message: '' });
    } catch (error: any) {
      if (error.request && error.request.status === 0) {
        Swal.fire({
          title: 'Succeed!',
          text: 'Your message has been sent successfully!',
          icon: 'success',
          confirmButtonColor: '#6366f1',
          timer: 2000,
          timerProgressBar: true,
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        Swal.fire({
          title: 'Failed!',
          text: 'An error occurred. Please try again later.',
          icon: 'error',
          confirmButtonColor: '#6366f1',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="px-[5%] sm:px-[5%] lg:px-[10%]">
      <div className="text-center lg:mt-[5%] mt-10 mb-2 sm:px-0 px-[5%]">
        <h2
          data-aos="fade-down"
          data-aos-duration="1000"
          className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]"
        >
          <span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
            Contact Me
          </span>
        </h2>
        <p
          data-aos="fade-up"
          data-aos-duration="1100"
          className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2"
        >
          <ThemedGradient>
            Have a question? Send me a message, and I’ll respond as soon as possible.
          </ThemedGradient>
        </p>
      </div>

      <div
        className="h-auto py-10 flex items-center justify-center 2xl:pr-[3.1%] lg:pr-[3.8%] md:px-0"
        id="Contact"
      >
        <div className="container px-[1%] grid grid-cols-1 lg:grid-cols-[45%_55%] 2xl:grid-cols-[35%_65%] gap-12">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-5 py-10 sm:p-8 transition-all duration-500 hover:shadow-[#6366f1]/10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                  Contact
                </h2>
                <p className="text-gray-400">
                  <ThemedGradient>
                    Anything you'd like to discuss? Send me a message and let's talk.
                  </ThemedGradient>
                </p>
              </div>
              <Share2 className="w-10 h-10 text-[#6366f1] opacity-50" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div data-aos="fade-up" data-aos-delay="100" className="relative group">
                <User
                  className={`absolute left-4 top-4 w-5 h-5 transition-colors
                    ${isDark ? "text-gray-400" : "text-gray-500"}
                     group-focus-within:text-[#6366f1] `}
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full p-4 pl-12 rounded-xl border transition-all duration-300
                    focus:outline-none focus:ring-2 focus:ring-[#6366f1]/30
                    hover:border-[#6366f1]/40 disabled:opacity-50
                    ${isDark
                      ? "bg-white/10 border-white/20 text-white placeholder-gray-500"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
                    }
                     `}
                  required
                />
              </div>

              <div data-aos="fade-up" data-aos-delay="200" className="relative group">
                <Mail className={`absolute left-4 top-4 w-5 h-5 transition-colors
                    ${isDark ? "text-gray-400" : "text-gray-500"}
                     group-focus-within:text-[#6366f1] `} />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                 className={`w-full p-4 pl-12 rounded-xl border transition-all duration-300
                    focus:outline-none focus:ring-2 focus:ring-[#6366f1]/30
                    hover:border-[#6366f1]/40 disabled:opacity-50
                    ${isDark
                      ? "bg-white/10 border-white/20 text-white placeholder-gray-500"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
                    }
                     `}
                  required
                />
              </div>

              <div data-aos="fade-up" data-aos-delay="300" className="relative group">
                <MessageSquare className={`absolute left-4 top-4 w-5 h-5 transition-colors
                    ${isDark ? "text-gray-400" : "text-gray-500"}
                     group-focus-within:text-[#6366f1] `} />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                 className={`w-full p-4 pl-12 rounded-xl border transition-all duration-300
                    focus:outline-none focus:ring-2 focus:ring-[#6366f1]/30
                    hover:border-[#6366f1]/40 disabled:opacity-50
                    ${isDark
                      ? "bg-white/10 border-white/20 text-white placeholder-gray-500"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
                    }
                     `}
                  required
                />
              </div>

              <button
                data-aos="fade-up"
                data-aos-delay="400"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#6366f1]/20 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? 'Send...' : 'Send Message'}
              </button>
            </form>

            <div className="mt-10 pt-6 border-t border-white/10 flex justify-center space-x-6">
              <SocialLinks />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-3 py-3 md:p-10 md:py-8 shadow-2xl transition-all duration-500 hover:shadow-[#6366f1]/10">
            <Comments />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
