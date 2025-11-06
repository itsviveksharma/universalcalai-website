
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      // In a real app, this is where you would send the data to a backend.
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto text-center bg-gray-800/50 p-8 rounded-lg border border-gray-700 animate-fade-in">
        <h1 className="text-3xl font-bold text-purple-400 mb-4">Thank You!</h1>
        <p className="text-gray-300">Your message has been received. We'll get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-gray-800/50 p-8 rounded-lg border border-gray-700 animate-fade-in">
      <h1 className="text-3xl font-bold text-purple-400 mb-6 text-center">Contact Us</h1>
      <p className="text-center text-gray-400 mb-8">Have a question or feedback? Fill out the form below to get in touch.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
          <textarea
            id="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          ></textarea>
        </div>
        <div>
          <button type="submit" className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-semibold transition-colors duration-300">
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactPage;
