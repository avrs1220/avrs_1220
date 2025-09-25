import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, Send, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Message sent! Thank you for reaching out.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/94789709926', '_blank');
  };

  const contactInfo = [
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      value: '+94 76 870 9926',
      action: () => window.location.href = 'tel:+94768709926'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'arazza2004@gmail.com',
      action: () => window.location.href = 'mailto:arazza2004@gmail.com'
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'WhatsApp',
      value: 'Chat with me',
      action: handleWhatsApp
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-[#fafafa] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#021533] mb-4">
            Get In <span className="text-[#fab002]">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready to collaborate or discuss opportunities? I'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="backdrop-blur-md bg-white/40 border border-gray-200/30 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[#021533] mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    onClick={info.action}
                    className="flex items-center p-4 bg-white/50 rounded-lg border border-gray-200/20 hover:bg-white/70 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex items-center justify-center w-12 h-12 bg-[#fab002]/10 rounded-xl mr-4 text-[#fab002] group-hover:bg-[#fab002]/20 transition-colors">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">{info.title}</p>
                      <p className="text-[#021533] font-semibold">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="backdrop-blur-md bg-gradient-to-r from-[#fab002]/10 to-[#021533]/10 border border-gray-200/30 rounded-2xl p-8 shadow-lg">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 text-[#fab002] mx-auto mb-4" />
                <h4 className="text-xl font-bold text-[#021533] mb-2">Quick Chat</h4>
                <p className="text-gray-600 mb-6">
                  For immediate assistance, feel free to message me directly on WhatsApp
                </p>
                <button
                  onClick={handleWhatsApp}
                  className="w-full px-6 py-3 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#128C7E] transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                >
                  <MessageCircle size={20} />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="backdrop-blur-md bg-white/40 border border-gray-200/30 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[#021533] mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#021533] mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fab002] focus:border-transparent transition-all duration-300"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#021533] mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fab002] focus:border-transparent transition-all duration-300"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#021533] mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fab002] focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Enter your message"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-[#fab002] text-white rounded-full font-medium hover:bg-[#e09e02] transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
              >
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;