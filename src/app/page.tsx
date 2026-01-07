import { Button } from "@/components/ui/button";
import { Play, Clock, Award, Users, Check, ArrowRight, Headphones, Laptop, GraduationCap } from "lucide-react";
import Image from "next/image";
import HeroImage from "@/assets/img/hero.svg";
import NiggaImage from "@/assets/img/nigga.svg";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 py-24 overflow-hidden">
        {/* Soft gradient shapes for depth */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl -mr-64 -mt-64"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/30 rounded-full blur-3xl -ml-64 -mb-64"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="text-gray-800">Learn any skill</span>
                <br />
                <span className="text-blue-600">anytime, anywhere</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We bring experienced tecasun and students together with one click. Take advantage of monthly, annual, and hourly lesson opportunities across all subjects.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  Start Learning
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8">
                  Login as tecasun
                </Button>
              </div>
            </div>

            {/* Right - Illustration */}
            <div className="relative">
              <div className="relative">
                {/* Main blue speech bubble/screen */}
                <Image
                  src={HeroImage.src || HeroImage}
                  alt="Hero Image"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-3xl"
                />
                {/* Decorative dots and shapes */}
                <div className="absolute top-4 right-12 w-3 h-3 bg-white rounded-full opacity-80"></div>
                <div className="absolute top-16 right-20 w-2 h-2 bg-blue-300 rounded-full"></div>
                <div className="absolute bottom-8 left-4 w-4 h-4 bg-blue-200 rounded-full opacity-60"></div>
                <div className="absolute top-24 left-8 w-2 h-2 bg-white rounded-full opacity-70"></div>
                <div className="absolute bottom-12 right-16 w-3 h-3 bg-blue-100 rounded-full"></div>

                {/* Cross shapes */}
                <div className="absolute top-8 left-12 text-blue-200 text-xl">+</div>
                <div className="absolute bottom-16 right-8 text-blue-100 text-lg">+</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose tecasun Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Why should you choose tecasun?
            </h2>
            <p className="text-xl text-gray-600">
              Everything for your learning in one place
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Play,
                title: "Individual and Group Online Lessons",
                description: "High-quality online video lessons with individual and group lesson options."
              },
              {
                icon: Clock,
                title: "Flexible Lesson Times",
                description: "Opportunity to easily choose which day and at what times you want to learn."
              },
              {
                icon: Award,
                title: "Experienced tecasun",
                description: "Our tecasun are selected from certified, experienced, professional individuals."
              },
              {
                icon: Users,
                title: "Diverse Courses",
                description: "Many opportunities across all subjects - from languages to finance, programming to business."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Become a tecasun Section */}
      <section className="py-10 bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Illustration */}
            <div className="flex items-center justify-center">
              <Image
                src={NiggaImage.src || NiggaImage}
                alt="Nigga Image"
                width={300}
                height={200}
                className="w-3/4 max-w-sm h-auto object-cover rounded-2xl"
              />
            </div>

            {/* Right - Text Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Start Teaching
              </h2>
              <ul className="space-y-4 mb-8">
                {[
                  "Find new students",
                  "Choose your own hours",
                  "Accept payments securely"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                Start lessons as a tecasun
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How to use tecasun Section */}
      <section className="py-20 bg-gradient-to-b from-white via-slate-50/50 to-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              How to use tecasun?
            </h2>
            <p className="text-xl text-gray-600">
              Benefit from the platform in three steps
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
            {[
              {
                number: "1",
                title: "Register",
                description: "Create your account in minutes"
              },
              {
                number: "2",
                title: "Choose suitable times",
                description: "Select your preferred schedule"
              },
              {
                number: "3",
                title: "Start lessons",
                description: "Begin learning or teaching"
              }
            ].map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 text-center max-w-xs">{step.description}</p>
                {index < 2 && (
                  <ArrowRight className="hidden md:block w-8 h-8 text-blue-600 mt-4 md:mt-0 md:absolute md:right-[-2rem] relative" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo and Contact */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">T</span>
                </div>
                <span className="text-2xl font-bold">ecasun</span>
              </div>
              <p className="text-gray-400 mb-2">Phone: 055-222-22-22</p>
              <p className="text-gray-400">tecasun.az</p>
            </div>

            {/* For Students */}
            <div>
              <h3 className="font-bold mb-4">For Students</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Find mentor</a></li>
                <li><a href="#" className="hover:text-white transition">How tecasun Works</a></li>
                <li><a href="#" className="hover:text-white transition">Prices</a></li>
              </ul>
            </div>

            {/* For tecasuns */}
            <div>
              <h3 className="font-bold mb-4">For tecasun</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Registration</a></li>
                <li><a href="#" className="hover:text-white transition">How tecasun Works</a></li>
                <li><a href="#" className="hover:text-white transition">Materials for tecasun</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Help</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
