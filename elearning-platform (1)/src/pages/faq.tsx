import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FadeIn from '@/components/ui/fade-in';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { 
  Search,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  BookOpen,
  CreditCard,
  Shield,
  Users
} from 'lucide-react';

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const categories = [
    { id: 'all', name: 'All Questions', icon: HelpCircle },
    { id: 'courses', name: 'Courses', icon: BookOpen },
    { id: 'account', name: 'Account', icon: Users },
    { id: 'payment', name: 'Payment', icon: CreditCard },
    { id: 'technical', name: 'Technical', icon: Shield },
  ];

  const faqs = [
    {
      id: 1,
      category: 'courses',
      question: 'How do I enroll in a course?',
      answer: 'To enroll in a course, simply browse our course catalog, select the course you want, and click the "Enroll Now" button. If you\'re not logged in, you\'ll be prompted to create an account or sign in first.'
    },
    {
      id: 2,
      category: 'courses',
      question: 'Can I access courses offline?',
      answer: 'Currently, our courses require an internet connection. However, you can take notes during lessons and download course materials like PDFs and assignments for offline study.'
    },
    {
      id: 3,
      category: 'courses',
      question: 'How long do I have access to a course after enrollment?',
      answer: 'Once you enroll in a course, you have lifetime access to the course content. You can learn at your own pace and revisit materials whenever you need.'
    },
    {
      id: 4,
      category: 'account',
      question: 'How do I reset my password?',
      answer: 'Click on the "Forgot Password" link on the login page, enter your email address, and we\'ll send you instructions to reset your password.'
    },
    {
      id: 5,
      category: 'account',
      question: 'Can I change my email address?',
      answer: 'Yes, you can update your email address in your profile settings. Go to Dashboard > Profile > Settings to make changes.'
    },
    {
      id: 6,
      category: 'payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and various local payment methods depending on your region.'
    },
    {
      id: 7,
      category: 'payment',
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with a course, you can request a full refund within 30 days of purchase.'
    },
    {
      id: 8,
      category: 'technical',
      question: 'What are the system requirements?',
      answer: 'SmartLearn works on any modern web browser (Chrome, Firefox, Safari, Edge). For the best experience, ensure you have a stable internet connection and updated browser.'
    },
    {
      id: 9,
      category: 'technical',
      question: 'I\'m having trouble with video playback. What should I do?',
      answer: 'Try refreshing the page, clearing your browser cache, or switching to a different browser. If the problem persists, contact our support team for assistance.'
    },
    {
      id: 10,
      category: 'courses',
      question: 'Do I get a certificate after completing a course?',
      answer: 'Yes! You\'ll receive a certificate of completion for each course you finish. Certificates can be downloaded as PDFs and shared on your LinkedIn profile.'
    },
    {
      id: 11,
      category: 'courses',
      question: 'How does the skill assessment work?',
      answer: 'Our AI-powered skill assessment consists of 10 carefully selected questions that evaluate your knowledge across various technical areas. Based on your answers, our ML model provides personalized course recommendations and skill insights.'
    },
    {
      id: 12,
      category: 'account',
      question: 'Can I delete my account?',
      answer: 'Yes, you can delete your account from the Settings page. Please note that this action is irreversible and will remove all your progress and data.'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle contact form submission
    console.log('Contact form submitted:', contactForm);
    // Reset form
    setContactForm({ name: '', email: '', subject: '', message: '' });
    // Show success message (in a real app, you'd show a toast or modal)
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
                Find answers to common questions about SmartLearn. 
                Can't find what you're looking for? Contact our support team.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-lg mx-auto relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 w-full text-gray-900"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FadeIn>
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <HelpCircle className="w-5 h-5" />
                    <span>Categories</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category.id
                            ? 'bg-blue-100 text-blue-700'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        <category.icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{category.name}</span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            {/* Quick Contact */}
            <FadeIn delay={100}>
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Need More Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-sm">
                      <Clock className="w-4 h-4 text-green-500" />
                      <span>24/7 Support Available</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <MessageCircle className="w-4 h-4 text-blue-500" />
                      <span>Live Chat Support</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <Mail className="w-4 h-4 text-purple-500" />
                      <span>support@smartlearn.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <FadeIn>
              <div className="mb-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {searchQuery ? `Search Results` : 
                     selectedCategory === 'all' ? 'All Questions' : 
                     categories.find(c => c.id === selectedCategory)?.name}
                  </h2>
                  <Badge variant="secondary">
                    {filteredFAQs.length} {filteredFAQs.length === 1 ? 'question' : 'questions'}
                  </Badge>
                </div>
              </div>
            </FadeIn>

            {filteredFAQs.length === 0 ? (
              <FadeIn>
                <Card>
                  <CardContent className="p-12 text-center">
                    <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      No questions found
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Try adjusting your search or browse a different category.
                    </p>
                    <Button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
                      View All Questions
                    </Button>
                  </CardContent>
                </Card>
              </FadeIn>
            ) : (
              <FadeIn>
                <Card>
                  <CardContent className="p-6">
                    <Accordion type="single" collapsible className="w-full">
                      {filteredFAQs.map((faq, index) => (
                        <AccordionItem key={faq.id} value={faq.id.toString()}>
                          <AccordionTrigger className="text-left hover:no-underline">
                            <div className="flex items-start space-x-3">
                              <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                              <span className="font-medium">{faq.question}</span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="ml-8 pt-2">
                              <p className="text-gray-600">{faq.answer}</p>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </FadeIn>
            )}

            {/* Contact Form */}
            <FadeIn delay={200}>
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageCircle className="w-5 h-5" />
                    <span>Still have questions?</span>
                  </CardTitle>
                  <p className="text-gray-600">
                    Send us a message and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          name="name"
                          value={contactForm.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={contactForm.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={contactForm.subject}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={contactForm.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full md:w-auto">
                      <Mail className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}