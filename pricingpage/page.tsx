'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for trying out ImagineX',
    features: [
      '10 images per month',
      'Standard quality',
      'Watermarked downloads',
      'Watch ads to remove watermarks',
      'Community support'
    ]
  },
  {
    name: 'Pro',
    price: '$19',
    period: 'per month',
    description: 'For creative professionals',
    features: [
      '500 images per month',
      'High quality (1024x1024)',
      'No watermarks',
      'Priority generation',
      'Commercial license',
      'Email support'
    ],
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'per month',
    description: 'For teams and businesses',
    features: [
      'Unlimited images',
      'Ultra quality (2048x2048)',
      'No watermarks',
      'Fastest generation',
      'Commercial license',
      'API access',
      'Priority support',
      'Custom models'
    ]
  }
];

export default function Pricing() {
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('imaginex_theme');
    setIsDarkTheme(savedTheme !== 'light');
  }, []);

  return (
    <div 
      className="min-h-screen relative overflow-hidden transition-colors duration-300"
      style={{
        backgroundImage: isDarkTheme 
          ? 'linear-gradient(135deg, #1a3a1a 0%, #2d5a2d 50%, #1a3a1a 100%)'
          : 'linear-gradient(135deg, #a8d5ba 0%, #c8e6c9 50%, #d4edda 100%)',
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20px 20px, rgba(255,255,255,0.2) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Header */}
      <header className={`border-b backdrop-blur-md sticky top-0 z-50 ${
        isDarkTheme ? 'border-gray-700/50 bg-black/40' : 'border-gray-300/50 bg-white/60'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-8">
            <h1 className="text-2xl font-bold tracking-tight">
              <span className={isDarkTheme ? 'text-white' : 'text-white'}>Imagine</span>
              <span className={isDarkTheme ? 'text-green-500' : 'text-green-600'}>X</span>
            </h1>
          </Link>
          
          <Link
            href="/"
            className={`font-medium transition-colors ${
              isDarkTheme ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
            }`}
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Pricing Hero */}
      <div className="max-w-7xl mx-auto px-6 py-16 text-center relative z-10">
        <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${
          isDarkTheme ? 'text-white' : 'text-gray-900'
        }`}>
          Choose Your Plan
        </h1>
        <p className={`text-xl max-w-2xl mx-auto font-medium ${
          isDarkTheme ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Start free and upgrade as your creative needs grow. No hidden fees, cancel anytime.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-6 pb-24 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-blue-600 to-green-500 text-white shadow-2xl scale-105 border-2 border-green-400'
                  : isDarkTheme
                  ? 'bg-black text-white border border-gray-800 shadow-lg hover:shadow-xl'
                  : 'bg-white text-gray-900 border border-gray-200 shadow-lg hover:shadow-xl'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-sm font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-5xl font-bold">
                    {plan.price}
                  </span>
                  <span className={`text-lg ${
                    plan.highlighted ? 'text-blue-100' : isDarkTheme ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    /{plan.period}
                  </span>
                </div>
                <p className={`text-sm font-medium ${
                  plan.highlighted ? 'text-blue-100' : isDarkTheme ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? 'text-green-200' : 'text-green-500'
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={`text-sm font-medium ${
                      plan.highlighted ? 'text-blue-50' : isDarkTheme ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-[1.02] ${
                  plan.highlighted
                    ? 'bg-white text-green-600 hover:bg-blue-50 shadow-lg hover:shadow-xl'
                    : 'bg-gradient-to-r from-blue-600 to-green-500 text-white hover:shadow-lg'
                }`}
              >
                {plan.name === 'Free' ? 'Get Started' : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className={`text-3xl font-bold text-center mb-12 ${
            isDarkTheme ? 'text-white' : 'text-gray-900'
          }`}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                question: 'Can I change plans later?',
                answer: 'Yes! You can upgrade, downgrade, or cancel your plan at any time. Changes take effect at the start of your next billing cycle.'
              },
              {
                question: 'What happens to my images after I cancel?',
                answer: 'All images you\'ve generated remain accessible in your account. You can download them anytime, even after canceling.'
              },
              {
                question: 'Do you offer refunds?',
                answer: 'We offer a 14-day money-back guarantee on all paid plans. If you\'re not satisfied, contact our support team for a full refund.'
              },
              {
                question: 'Can I use generated images commercially?',
                answer: 'Pro and Enterprise plans include a commercial license. Free plan images are for personal use only unless you watch the ad to remove the watermark.'
              }
            ].map((faq, index) => (
              <div
                key={index}
                className={`rounded-xl p-6 border transition-all duration-300 ${
                  isDarkTheme 
                    ? 'bg-black border-gray-800' 
                    : 'bg-white border-gray-200'
                }`}
              >
                <h3 className={`text-lg font-semibold mb-2 ${
                  isDarkTheme ? 'text-white' : 'text-gray-900'
                }`}>
                  {faq.question}
                </h3>
                <p className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-24 text-center">
          <h3 className={`text-2xl font-bold mb-4 ${
            isDarkTheme ? 'text-white' : 'text-gray-900'
          }`}>
            Need a custom solution?
          </h3>
          <p className={`mb-6 font-medium ${
            isDarkTheme ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Contact our team to discuss enterprise features, volume pricing, or custom integrations.
          </p>
          <button className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-[1.02] shadow-lg ${
            isDarkTheme 
              ? 'bg-white text-gray-900 hover:bg-gray-100' 
              : 'bg-gray-900 text-white hover:bg-gray-800'
          }`}>
            Contact Sales
          </button>
        </div>
      </div>

      {/* Theme Toggle Button - Bottom Right */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={() => {
            const newTheme = !isDarkTheme;
            setIsDarkTheme(newTheme);
            localStorage.setItem('imaginex_theme', newTheme ? 'dark' : 'light');
          }}
          className={`p-3 rounded-full transition-all duration-300 shadow-lg ${
            isDarkTheme 
              ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
              : 'bg-white text-gray-800 hover:bg-gray-100'
          }`}
        >
          {isDarkTheme ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </div>
  );
}
