import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CourseCard from '@/components/courses/CourseCard';
import FadeIn from '@/components/ui/fade-in';
import { 
  GraduationCap, 
  Brain, 
  Trophy, 
  Users, 
  Star, 
  Play, 
  CheckCircle,
  ArrowRight,
  BookOpen,
  Target,
  Zap
} from 'lucide-react';
import { Course } from '@/types';
import { CourseService } from '@/lib/courses';

export default function HomePage() {
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);

  useEffect(() => {
    const courses = CourseService.getCourses();
    setFeaturedCourses(courses.slice(0, 4));
  }, []);

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Personalized learning paths powered by advanced machine learning algorithms.',
    },
    {
      icon: Target,
      title: 'Skill Assessment',
      description: 'Take comprehensive assessments to identify your strengths and areas for improvement.',
    },
    {
      icon: Trophy,
      title: 'Certifications',
      description: 'Earn industry-recognized certificates to showcase your expertise.',
    },
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals and experienced educators.',
    },
  ];

  const stats = [
    { number: '10,000+', label: 'Active Learners' },
    { number: '500+', label: 'Expert Courses' },
    { number: '50+', label: 'Industry Partners' },
    { number: '95%', label: 'Success Rate' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="text-white">
                <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  Master Skills with
                  <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    AI-Powered Learning
                  </span>
                </h1>
                <p className="text-xl text-blue-100 mb-8 max-w-lg">
                  Unlock your potential with personalized courses, intelligent assessments, 
                  and adaptive learning paths designed for your success.
                </p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100" asChild>
                    <Link href="/courses">
                      Explore Courses
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                    <Link href="/assessment">
                      <Brain className="mr-2 w-5 h-5" />
                      Take Skill Test
                    </Link>
                  </Button>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="relative">
                <div className="w-full max-w-md mx-auto">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                      <GraduationCap className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-white text-xl font-semibold mb-4">Start Learning Today</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 text-blue-100">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span>Personalized learning paths</span>
                      </div>
                      <div className="flex items-center space-x-3 text-blue-100">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span>Expert-created content</span>
                      </div>
                      <div className="flex items-center space-x-3 text-blue-100">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span>Industry certifications</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose SmartLearn?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience the future of education with our innovative platform designed 
                to accelerate your learning journey and career growth.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FadeIn key={index} delay={index * 100}>
                <Card className="text-center h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Featured Courses
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover our most popular courses designed by industry experts 
                to help you achieve your learning goals.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {featuredCourses.map((course, index) => (
              <FadeIn key={course.id} delay={index * 100}>
                <CourseCard course={course} showPreview />
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="text-center">
              <Button size="lg" asChild>
                <Link href="/courses">
                  View All Courses
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-white">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Transform Your Career?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Join thousands of learners who have already advanced their careers 
                with our AI-powered learning platform.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100" asChild>
                  <Link href="/auth/signup">
                    Get Started Free
                    <Zap className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                  <Link href="/assessment">
                    Take Skill Assessment
                  </Link>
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