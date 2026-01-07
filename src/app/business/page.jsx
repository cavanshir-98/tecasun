import { Button } from "@/components/ui/button";
import { Briefcase, Users, TrendingUp, Award, Globe, Target } from "lucide-react";

const features = [
  {
    icon: Briefcase,
    title: "Professional Development",
    description: "Upskill your team with business-focused English training"
  },
  {
    icon: Users,
    title: "Team Management",
    description: "Track progress and manage multiple learners easily"
  },
  {
    icon: TrendingUp,
    title: "ROI Tracking",
    description: "Measure the impact on your business performance"
  },
  {
    icon: Award,
    title: "Certified Tutors",
    description: "Expert business English instructors"
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Support teams across different time zones"
  },
  {
    icon: Target,
    title: "Custom Programs",
    description: "Tailored to your industry and goals"
  }
];

const solutions = [
  {
    title: "Small Business",
    subtitle: "5-50 employees",
    price: "Starting at $29/user/month",
    features: [
      "Flexible scheduling",
      "Basic reporting",
      "Email support",
      "Standard curriculum"
    ],
    popular: false
  },
  {
    title: "Enterprise",
    subtitle: "50+ employees",
    price: "Custom pricing",
    features: [
      "Dedicated account manager",
      "Advanced analytics",
      "Priority support",
      "Custom curriculum",
      "API integration",
      "SSO authentication"
    ],
    popular: true
  },
  {
    title: "Corporate Training",
    subtitle: "Large organizations",
    price: "Contact us",
    features: [
      "On-site training options",
      "Department-specific programs",
      "Executive coaching",
      "Certification programs"
    ],
    popular: false
  }
];

const industries = [
  "Technology",
  "Finance",
  "Healthcare",
  "Manufacturing",
  "Retail",
  "Hospitality",
  "Legal",
  "Consulting"
];

const testimonials = [
  {
    quote: "Cambly Business has transformed our international team's communication. Our global meetings are now much more productive.",
    author: "Jennifer L.",
    role: "HR Director",
    company: "Tech Corp"
  },
  {
    quote: "The ROI was clear within 3 months. Our sales team can now confidently present to international clients.",
    author: "Robert K.",
    role: "VP of Sales",
    company: "Global Solutions Inc"
  }
];

export default function BusinessPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 to-indigo-900 text-white py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold mb-6">
                For Business
              </div>
              <h1 className="text-6xl font-bold mb-6">
                Empower Your Team with Business English
              </h1>
              <p className="text-xl mb-8 text-white/90">
                Give your employees the language skills they need to succeed in the global marketplace
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold">
                  Request Demo
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                  Get Quote
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="bg-white/20 h-4 rounded w-3/4" />
                  <div className="bg-white/20 h-4 rounded w-full" />
                  <div className="bg-white/20 h-4 rounded w-2/3" />
                  <div className="bg-yellow-400/40 h-20 rounded-lg mt-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">
            Everything Your Business Needs
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white border rounded-2xl p-8 hover:shadow-lg transition">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Solutions */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Choose Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 ${
                  solution.popular
                    ? "ring-2 ring-blue-600 shadow-xl scale-105"
                    : "shadow-sm"
                }`}
              >
                {solution.popular && (
                  <div className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-3xl font-bold mb-2">{solution.title}</h3>
                <p className="text-gray-600 mb-4">{solution.subtitle}</p>
                <div className="text-3xl font-bold mb-6">{solution.price}</div>
                <ul className="space-y-3 mb-8">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    solution.popular
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-gray-900 hover:bg-gray-800"
                  }`}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-8">Industries We Serve</h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Specialized programs tailored to the unique needs of your industry
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 hover:border-blue-600 px-8 py-4 rounded-full font-semibold text-lg transition cursor-pointer"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Trusted by Leading Companies</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
                <p className="text-lg mb-6 italic">"{testimonial.quote}"</p>
                <div className="border-t pt-4">
                  <div className="font-bold">{testimonial.author}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                  <div className="text-blue-600">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-700 to-indigo-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Transform Your Team?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Schedule a demo to see how Cambly Business can help your organization
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold">
              Schedule Demo
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

