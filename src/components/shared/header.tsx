import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Container } from "./container";
import { Button } from "../ui/button";

interface HeaderProps {
  className?: string;
}

export const Header = ({ className }: HeaderProps) => {
  return (
    <header className={cn("bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm", className)}>
      <Container className="flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-blue-600">T</span>
          <span className="text-2xl font-semibold text-gray-700">ecasun</span>
        </Link>

        {/* Right side - Navigation */}
        <nav className="flex items-center gap-6">
          <Link href="#" className="text-gray-700 hover:text-blue-600 transition font-medium">
            Help
          </Link>
          <Link href="#" className="text-gray-700 hover:text-blue-600 transition font-medium">
            About Us
          </Link>
          <Link href="#" className="text-gray-700 hover:text-blue-600 transition font-medium">
            Teach with us
          </Link>
          <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
            Log in
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Sign up
          </Button>
        </nav>
      </Container>
    </header>
  );
};

export default Header;
