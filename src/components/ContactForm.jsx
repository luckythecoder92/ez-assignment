import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
        setErrors({});
        setTimeout(() => setSuccess(false), 3000);
        
        // Scroll to the top of the form smoothly
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        const data = await response.json();
        throw new Error(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors(prev => ({
        ...prev,
        submit: error.message || 'Failed to submit form. Please try again.'
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {success && (
        <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg animate-fade-in">
          Form Submitted Successfully! We'll get back to you soon.
        </div>
      )}
      {errors.submit && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg animate-fade-in">
          {errors.submit}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full p-4 bg-white/80 backdrop-blur-sm border-0 rounded-lg focus:ring-2 focus:ring-[#FF5722] transition-all placeholder:text-gray-500 ${
              errors.name ? 'ring-2 ring-red-500' : ''
            }`}
            placeholder="Your name*"
          />
          {errors.name && (
            <p className="mt-1 text-red-500 text-sm">{errors.name}</p>
          )}
        </div>

        <div>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`w-full p-4 bg-white/80 backdrop-blur-sm border-0 rounded-lg focus:ring-2 focus:ring-[#FF5722] transition-all placeholder:text-gray-500 ${
              errors.email ? 'ring-2 ring-red-500' : ''
            }`}
            placeholder="Your email*"
          />
          {errors.email && (
            <p className="mt-1 text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        <div>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={`w-full p-4 bg-white/80 backdrop-blur-sm border-0 rounded-lg focus:ring-2 focus:ring-[#FF5722] transition-all placeholder:text-gray-500 ${
              errors.phone ? 'ring-2 ring-red-500' : ''
            }`}
            placeholder="Phone"
          />
          {errors.phone && (
            <p className="mt-1 text-red-500 text-sm">{errors.phone}</p>
          )}
        </div>

        <div>
          <textarea
            id="message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={`w-full p-4 bg-white/80 backdrop-blur-sm border-0 rounded-lg focus:ring-2 focus:ring-[#FF5722] transition-all min-h-[120px] placeholder:text-gray-500 ${
              errors.message ? 'ring-2 ring-red-500' : ''
            }`}
            placeholder="Your message*"
          />
          {errors.message && (
            <p className="mt-1 text-red-500 text-sm">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#FF5722] text-white py-4 px-8 rounded-lg font-medium hover:bg-[#F4511E] transition-colors disabled:bg-[#FFB74D] disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Submitting...
            </span>
          ) : (
            'Submit'
          )}
        </button>

        <div className="flex justify-between text-sm text-gray-600 mt-4">
          <a href="mailto:vernita@varnanfilms.co.in" className="hover:text-[#FF5722]">
            vernita@varnanfilms.co.in
          </a>
          <a href="tel:+919873684567" className="hover:text-[#FF5722]">
            +91 98736 84567
          </a>
        </div>
      </form>
    </div>
  );
}
