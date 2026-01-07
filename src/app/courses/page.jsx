import { Button } from "@/components/ui/button";
import { Clock, Users, BookOpen, Award } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Business English Mastery",
    description: "Master professional communication for the workplace",
    duration: "12 weeks",
    students: 3456,
    lessons: 36,
    level: "Intermediate to Advanced",
    price: "$299",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    title: "IELTS Preparation",
    description: "Comprehensive preparation for all four IELTS sections",
    duration: "10 weeks",
    students: 2876,
    lessons: 30,
    level: "Intermediate",
    price: "$349",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    title: "Conversational English",
    description: "Build confidence in everyday English conversations",
    duration: "8 weeks",
    students: 5432,
    lessons: 24,
    level: "Beginner to Intermediate",
    price: "$199",
    image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=600&fit=crop"
  },
  {
    id: 4,
    title: "Academic English Writing",
    description: "Develop advanced writing skills for university",
    duration: "10 weeks",
    students: 1987,
    lessons: 30,
    level: "Upper Intermediate",
    price: "$279",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=600&fit=crop"
  },
  {
    id: 5,
    title: "English for Travel",
    description: "Essential English for traveling around the world",
    duration: "6 weeks",
    students: 4321,
    lessons: 18,
    level: "Beginner",
    price: "$149",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop"
  },
  {
    id: 6,
    title: "Advanced Grammar",
    description: "Perfect your grammar and sentence structures",
    duration: "8 weeks",
    students: 2654,
    lessons: 24,
    level: "Advanced",
    price: "$229",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop"
  }
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-6xl font-bold mb-6">Structured Courses</h1>
            <p className="text-xl mb-8 text-white/90">
              Follow our expertly designed curriculum to achieve your English learning goals
            </p>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="container mx-auto px-6">
          <div className="flex gap-4 flex-wrap justify-center">
            <Button variant="outline" className="rounded-full">All Courses</Button>
            <Button variant="outline" className="rounded-full">Business</Button>
            <Button variant="outline" className="rounded-full">Test Preparation</Button>
            <Button variant="outline" className="rounded-full">Conversation</Button>
            <Button variant="outline" className="rounded-full">Academic</Button>
            <Button variant="outline" className="rounded-full">Travel</Button>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden">
                <div className="h-48 relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-lg">
                    {course.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-blue-600 font-semibold mb-2">{course.level}</div>
                  <h3 className="text-2xl font-bold mb-3">{course.title}</h3>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <BookOpen className="w-4 h-4" />
                      <span className="text-sm">{course.lessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 col-span-2">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{course.students.toLocaleString()} students enrolled</span>
                    </div>
                  </div>

                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Enroll Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Why Choose Our Courses?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "Expert Curriculum", text: "Designed by language learning professionals" },
              { icon: Users, title: "Live Classes", text: "Real-time interaction with tutors" },
              { icon: BookOpen, title: "Study Materials", text: "Comprehensive resources included" },
              { icon: Clock, title: "Flexible Schedule", text: "Learn at your own pace" }
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

