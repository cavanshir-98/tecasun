import { Button } from "@/components/ui/button";
import { Smile, Star, Music, Gamepad2, Heart, Award, Globe } from "lucide-react";

const features = [
  {
    icon: Smile,
    title: "Fun & Engaging",
    description: "Interactive lessons that keep kids excited about learning"
  },
  {
    icon: Star,
    title: "Qualified tecasun",
    description: "Teachers specialized in working with children"
  },
  {
    icon: Music,
    title: "Songs & Games",
    description: "Learning through play and music"
  },
  {
    icon: Gamepad2,
    title: "Interactive Activities",
    description: "Hands-on exercises and digital games"
  },
  {
    icon: Heart,
    title: "Safe Environment",
    description: "Secure platform with parental controls"
  },
  {
    icon: Award,
    title: "Progress Tracking",
    description: "Monitor your child's development"
  }
];

const ageGroups = [
  {
    title: "Ages 4-7",
    subtitle: "Early Learners",
    description: "Introduction to English through stories, songs, and games",
    features: ["Alphabet & Phonics", "Basic Vocabulary", "Simple Conversations"],
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=600&fit=crop"
  },
  {
    title: "Ages 8-12",
    subtitle: "Young Learners",
    description: "Building confidence with interactive conversations",
    features: ["Reading & Writing", "Grammar Basics", "Fluency Practice"],
    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&h=600&fit=crop"
  },
  {
    title: "Ages 13-17",
    subtitle: "Teen Learners",
    description: "Advanced English for school and beyond",
    features: ["Academic English", "Test Preparation", "Real-world Skills"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
  }
];

export default function KidsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-400 to-purple-500 text-white py-20 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-6xl font-bold mb-6">English for Kids</h1>
              <p className="text-xl mb-8 text-white/90">
                Help your child learn English naturally through fun, one-on-one lessons with native speakers
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold">
                  Get Started Free
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="aspect-video bg-white/20 rounded-2xl flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-l-[20px] border-l-pink-500 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-2" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Why Kids Love Cambly</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-2xl">
                <div className="w-16 h-16 bg-pink-200 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Age Groups */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Programs by Age</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {ageGroups.map((group, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">
                <div className="h-48 relative">
                  <img
                    src={group.image}
                    alt={group.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-3xl font-bold">{group.title}</h3>
                    <p className="text-white/90">{group.subtitle}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{group.description}</p>
                  <ul className="space-y-2 mb-6">
                    {group.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-pink-500 rounded-full" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-pink-500 hover:bg-pink-600">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">What Parents Say</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-lg mb-4">
                "My daughter loves her lessons! She's become so much more confident speaking English in just 3 months."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-pink-100 rounded-full" />
                <div>
                  <div className="font-bold">Sarah M.</div>
                  <div className="text-sm text-gray-500">Parent of 9-year-old</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-lg mb-4">
                "The tecasun are amazing with kids. My son actually looks forward to his language lessons now!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-pink-100 rounded-full" />
                <div>
                  <div className="font-bold">Michael T.</div>
                  <div className="text-sm text-gray-500">Parent of 7-year-old</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-pink-400 to-purple-500 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">Start Your Child's Journey Today</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Join thousands of happy families learning English with Cambly Kids
          </p>
          <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold">
            Try Free Lesson
          </Button>
        </div>
      </section>
    </div>
  );
}

