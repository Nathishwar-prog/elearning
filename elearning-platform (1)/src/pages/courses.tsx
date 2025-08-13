import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CourseCard from '@/components/courses/CourseCard';
import CourseFilters from '@/components/courses/CourseFilters';
import FadeIn from '@/components/ui/fade-in';
import { Button } from '@/components/ui/button';
import { Course, CourseFilters as CourseFiltersType } from '@/types';
import { CourseService } from '@/lib/courses';
import { Grid, List } from 'lucide-react';

export default function CoursesPage() {
  const [searchParams] = useSearchParams();
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [filters, setFilters] = useState<CourseFiltersType>({});
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const allCourses = CourseService.getCourses();
    setCourses(allCourses);
    setIsLoading(false);

    // Set initial search from URL
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      setFilters({ search: searchQuery });
    }
  }, [searchParams]);

  useEffect(() => {
    let filtered = [...courses];

    // Apply search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm) ||
        course.description.toLowerCase().includes(searchTerm) ||
        course.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
        course.instructorName.toLowerCase().includes(searchTerm)
      );
    }

    // Apply category filter
    if (filters.category) {
      filtered = filtered.filter(course => course.category === filters.category);
    }

    // Apply difficulty filter
    if (filters.difficulty) {
      filtered = filtered.filter(course => course.difficultyLevel === filters.difficulty);
    }

    // Apply duration filter
    if (filters.duration) {
      filtered = filtered.filter(course => {
        const hours = course.duration / 60;
        switch (filters.duration) {
          case 'short':
            return hours < 5;
          case 'medium':
            return hours >= 5 && hours <= 10;
          case 'long':
            return hours > 10;
          default:
            return true;
        }
      });
    }

    // Apply price filter
    if (filters.price) {
      filtered = filtered.filter(course => {
        switch (filters.price) {
          case 'free':
            return course.price === 0;
          case 'under50':
            return course.price > 0 && course.price < 50;
          case 'under100':
            return course.price >= 50 && course.price < 100;
          case 'over100':
            return course.price >= 100;
          default:
            return true;
        }
      });
    }

    setFilteredCourses(filtered);
  }, [courses, filters]);

  const categories = [...new Set(courses.map(course => course.category))];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg h-80"></div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FadeIn>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Explore Courses
            </h1>
            <p className="text-xl text-gray-600">
              Discover courses designed to help you master new skills and advance your career.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <CourseFilters
            filters={filters}
            onFiltersChange={setFilters}
            categories={categories}
            totalResults={filteredCourses.length}
          />
        </FadeIn>

        <FadeIn delay={200}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              {filteredCourses.length} Courses
            </h2>
            
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </FadeIn>

        {filteredCourses.length === 0 ? (
          <FadeIn delay={300}>
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No courses found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your filters or search terms to find more courses.
              </p>
              <Button onClick={() => setFilters({})}>
                Clear All Filters
              </Button>
            </div>
          </FadeIn>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredCourses.map((course, index) => (
              <FadeIn key={course.id} delay={300 + index * 50}>
                <CourseCard course={course} showPreview />
              </FadeIn>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}