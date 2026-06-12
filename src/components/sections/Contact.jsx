import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    setStatus('loading');
    
    const payload = {
      user_name: data.name,
      user_email: data.email,
      user_company: data.company || '',
      selected_services: data.services || '',
      message: data.message,
    };

    try {
      // Note: In a real scenario, these IDs should be in .env
      // Using placeholder IDs as per typical template setup, these would be replaced by actual credentials
      await emailjs.send(
        'YOUR_SERVICE_ID', 
        'YOUR_TEMPLATE_ID', 
        payload, 
        'YOUR_PUBLIC_KEY'
      );
      setStatus('success');
      reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Failed to send email:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 relative bg-black/40 border-t border-white/5">
      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle 
          title="Start Your Journey" 
          subtitle="Ready to transform your infrastructure? Contact us for a consultation."
          centered 
        />
        
        <div className="max-w-2xl mx-auto mt-12 bg-gray-900/50 backdrop-blur-md p-8 rounded-2xl border border-white/10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Name <span className="text-primary">*</span></label>
                <input
                  id="name"
                  type="text"
                  className={`w-full bg-black/50 border ${errors.name ? 'border-red-500' : 'border-white/10 focus:border-primary'} rounded-lg px-4 py-3 text-white outline-none transition-colors`}
                  placeholder="John Doe"
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email <span className="text-primary">*</span></label>
                <input
                  id="email"
                  type="email"
                  className={`w-full bg-black/50 border ${errors.email ? 'border-red-500' : 'border-white/10 focus:border-primary'} rounded-lg px-4 py-3 text-white outline-none transition-colors`}
                  placeholder="john@company.com"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-medium text-gray-300">Company</label>
              <input
                id="company"
                type="text"
                className="w-full bg-black/50 border border-white/10 focus:border-primary rounded-lg px-4 py-3 text-white outline-none transition-colors"
                placeholder="Company Name"
                {...register('company')}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="services" className="text-sm font-medium text-gray-300">Interested Services</label>
              <input
                id="services"
                type="text"
                className="w-full bg-black/50 border border-white/10 focus:border-primary rounded-lg px-4 py-3 text-white outline-none transition-colors"
                placeholder="e.g. Cloud Migration, CI/CD"
                {...register('services')}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-300">Message <span className="text-primary">*</span></label>
              <textarea
                id="message"
                rows="4"
                className={`w-full bg-black/50 border ${errors.message ? 'border-red-500' : 'border-white/10 focus:border-primary'} rounded-lg px-4 py-3 text-white outline-none transition-colors resize-none`}
                placeholder="Tell us about your project..."
                {...register('message', { required: 'Message is required' })}
              ></textarea>
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
            </div>

            <Button 
              type="submit" 
              className="w-full justify-center" 
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </Button>

            {status === 'success' && (
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm text-center">
                Message sent successfully! We will get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
                Failed to send message. Please try again later.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
