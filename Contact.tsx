
import React, { useState } from 'react';

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formState);
    setIsSubmitted(true);
    setFormState({ name: '', email: '', phone: '', service: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold">Book Your Service</h2>
          <p className="mt-4 text-lg text-gray-300">
            Have a question or want to book an appointment? Fill out the form below.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          {isSubmitted ? (
            <div className="bg-green-500 text-white font-bold p-6 rounded-lg text-center text-xl">
              Thank you! Your request has been submitted. We'll be in touch soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" name="name" placeholder="Your Name" value={formState.name} onChange={handleChange} required className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
              <input type="email" name="email" placeholder="Your Email" value={formState.email} onChange={handleChange} required className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
              <input type="tel" name="phone" placeholder="Your Phone Number" value={formState.phone} onChange={handleChange} required className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
              <select name="service" value={formState.service} onChange={handleChange} required className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option value="">Select Service Type</option>
                <option>Oil Change</option>
                <option>Diagnostics</option>
                <option>Tire Services</option>
                <option>Detailing</option>
                <option>Brake Repairs</option>
                <option>Other</option>
              </select>
              <textarea name="message" placeholder="Your Message (optional)" value={formState.message} onChange={handleChange} rows={4} className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"></textarea>
              <button type="submit" className="w-full bg-amber-500 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg hover:bg-amber-400 transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg">
                Submit Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
