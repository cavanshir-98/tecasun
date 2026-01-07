import { Button } from "@/components/ui/button";
import { Star, Globe, Calendar } from "lucide-react";

const tecasuns = [
  {
    id: 1,
    name: "Sarah Johnson",
    country: "United States",
    rating: 4.9,
    lessons: 2453,
    specialties: ["Business English", "IELTS Prep", "Conversation"],
    image: "https://i.pravatar.cc/300?img=1"
  },
  {
    id: 2,
    name: "Michael Chen",
    country: "United Kingdom",
    rating: 4.8,
    lessons: 1876,
    specialties: ["Academic English", "TOEFL", "Grammar"],
    image: "https://i.pravatar.cc/300?img=2"
  },
  {
    id: 3,
    name: "Emma Williams",
    country: "Australia",
    rating: 5.0,
    lessons: 3201,
    specialties: ["Conversation", "Pronunciation", "Kids"],
    image: "https://i.pravatar.cc/300?img=3"
  },
  {
    id: 4,
    name: "David Brown",
    country: "Canada",
    rating: 4.9,
    lessons: 2987,
    specialties: ["Business English", "Interview Prep", "Writing"],
    image: "https://i.pravatar.cc/300?img=4"
  },
  {
    id: 5,
    name: "Lisa Anderson",
    country: "United States",
    rating: 4.7,
    lessons: 1654,
    specialties: ["Travel English", "Conversation", "Culture"],
    image: "https://i.pravatar.cc/300?img=5"
  },
  {
    id: 6,
    name: "James Wilson",
    country: "United Kingdom",
    rating: 4.9,
    lessons: 2765,
    specialties: ["Business English", "Accent Reduction", "Advanced"],
    image: "https://i.pravatar.cc/300?img=6"
  }
];

export default function TecasunsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-500 to-teal-600 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-6xl font-bold mb-6">Meet Our tecasuns</h1>
            <p className="text-xl mb-8 text-white/90">
              Connect with experienced native English speakers from around the world
            </p>
            <div className="flex gap-4 justify-center">
              <input
                type="text"
                placeholder="Search by name or specialty..."
                className="px-6 py-3 rounded-full w-96 text-black"
              />
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="container mx-auto px-6">
          <div className="flex gap-4 flex-wrap">
            <Button variant="outline" className="rounded-full">All Countries</Button>
            <Button variant="outline" className="rounded-full">Business English</Button>
            <Button variant="outline" className="rounded-full">IELTS/TOEFL</Button>
            <Button variant="outline" className="rounded-full">Conversation</Button>
            <Button variant="outline" className="rounded-full">Kids</Button>
          </div>
        </div>
      </section>

      {/* tecasuns Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tecasuns.map((tecasun) => (
              <div key={tecasun.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden">
                <div className="aspect-square relative">
                  <img
                    src={tecasun.image}
                    alt={tecasun.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                    <Star className="w-4 h-4 fill-current" />
                    {tecasun.rating}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{tecasun.name}</h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Globe className="w-4 h-4" />
                    <span>{tecasun.country}</span>
                    <span className="mx-2">•</span>
                    <span>{tecasun.lessons} lessons</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tecasun.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 px-3 py-1 rounded-full text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Book a Lesson
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

