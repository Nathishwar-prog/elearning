import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FadeIn from '@/components/ui/fade-in';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  GraduationCap, 
  Target, 
  Users, 
  Award, 
  Brain, 
  Globe, 
  Heart,
  Zap,
  BookOpen,
  TrendingUp
} from 'lucide-react';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Co-Founder',
      bio: 'Former Google AI researcher with 10+ years in educational technology.',
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Michael Chen',
      role: 'CTO & Co-Founder',
      bio: 'Ex-Stanford professor specializing in machine learning and personalized education.',
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Learning Design',
      bio: 'Educational psychologist focused on adaptive learning methodologies.',
      image: '/api/placeholder/150/150'
    },
    {
      name: 'David Kim',
      role: 'Lead Data Scientist',
      bio: 'PhD in AI with expertise in recommendation systems and learning analytics.',
      image: '/api/placeholder/150/150'
    }
  ];

  const values = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'We leverage cutting-edge artificial intelligence to create personalized learning experiences that adapt to each learner\'s unique needs and pace.'
    },
    {
      icon: Users,
      title: 'Inclusive Education',
      description: 'We believe quality education should be accessible to everyone, regardless of background, location, or financial circumstances.'
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Every course and feature is designed with clear learning objectives, helping students achieve measurable career and personal growth.'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'We connect learners worldwide, fostering collaboration and knowledge sharing across cultures and industries.'
    }
  ];

  const stats = [
    { number: '1M+', label: 'Learners Worldwide' },
    { number: '500+', label: 'Expert Instructors' },
    { number: '50+', label: 'Countries Served' },
    { number: '95%', label: 'Completion Rate' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Empowering Global Learning Through
                <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  AI Innovation
                </span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
                SmartLearn is revolutionizing education by combining artificial intelligence with 
                world-class content to create personalized learning experiences that unlock human potential.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Start Learning Today
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Meet Our Team
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                To democratize quality education by making personalized, AI-driven learning 
                accessible to everyone, everywhere. We're building the future of education 
                where every learner can achieve their full potential.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <FadeIn key={index} delay={index * 100}>
                <Card className="text-center h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    SmartLearn was born from a simple observation: traditional education 
                    wasn't keeping pace with how people actually learn best. Our founders, 
                    both former researchers at leading tech companies, witnessed firsthand 
                    how AI could transform learning experiences.
                  </p>
                  <p>
                    In 2021, we set out to create an educational platform that would adapt 
                    to each learner's unique style, pace, and goals. What started as a small 
                    team of passionate educators and technologists has grown into a global 
                    community of over 1 million learners.
                  </p>
                  <p>
                    Today, SmartLearn continues to push the boundaries of what's possible 
                    in education, using advanced AI to create learning experiences that are 
                    not just personalized, but truly transformative.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="relative">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <BookOpen className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-2xl font-bold">500K+</div>
                      <div className="text-sm text-blue-100">Lessons Completed</div>
                    </div>
                    <div className="text-center">
                      <Award className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-2xl font-bold">50K+</div>
                      <div className="text-sm text-blue-100">Certificates Earned</div>
                    </div>
                    <div className="text-center">
                      <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-2xl font-bold">98%</div>
                      <div className="text-sm text-blue-100">Career Advancement</div>
                    </div>
                    <div className="text-center">
                      <Heart className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-2xl font-bold">4.9</div>
                      <div className="text-sm text-blue-100">Average Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our diverse team of educators, technologists, and researchers is united 
                by a shared passion for transforming education through innovation.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <FadeIn key={index} delay={index * 100}>
                <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <Avatar className="w-24 h-24 mx-auto mb-4">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback className="text-lg">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {member.name}
                    </h3>
                    <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-white">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Transform Your Learning Journey?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Join millions of learners who are already advancing their careers 
                with SmartLearn's AI-powered education platform.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Zap className="w-5 h-5 mr-2" />
                  Start Learning Free
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Brain className="w-5 h-5 mr-2" />
                  Take Skill Assessment
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}