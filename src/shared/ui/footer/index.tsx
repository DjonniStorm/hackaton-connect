"use client";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  const handleEmailSenderSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log(event);
    if (Array.isArray(event.target) && event.target.length > 1) {
      console.log(event.target[0].value);
    }
  };
  return (
    <footer className="relative bg-gradient-to-b from-background to-primary/10 pt-20 w-full flex justify-around">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 h-[500px] w-[1800px] animate-wave">
          <svg
            className="h-full w-full"
            viewBox="0 0 1800 500"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 250C200 150 400 50 600 100C800 150 1000 350 1200 300C1400 250 1600 150 1800 250V500H0V250Z"
              fill="currentColor"
              className="text-primary/5"
            />
            <path
              d="M0 250C200 200 400 100 600 150C800 200 1000 350 1200 300C1400 250 1600 200 1800 250V500H0V250Z"
              fill="currentColor"
              className="text-primary/10"
            />
          </svg>
        </div>
      </div>
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <h2 className="mb-4 text-2xl font-bold">Подписаться на новости</h2>
            <form className="space-y-2" onSubmit={handleEmailSenderSubmit}>
              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  placeholder="Введите свой email"
                  type="email"
                  className="backdrop-blur-sm"
                />
              </div>
              <Button type="submit" className="w-full">
                Подписаться
              </Button>
            </form>
          </div>
          <div className="lg:col-span-3 lg:flex lg:flex-col lg:items-center">
            <h3 className="mb-4 text-lg font-semibold">Наши контакты</h3>
            <address className="space-y-2 text-sm not-italic">
              <p>Ульяновск, УлГТУ</p>
              <p>Email: hello@example.com</p>
            </address>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Команда undefined. All rights reserved.
          </p>
        </div>
      </div>
      <style jsx>{`
        @keyframes wave {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-wave {
          animation: wave 15s linear infinite;
        }
      `}</style>
    </footer>
  );
};

Footer.displayName = "Footer";

export { Footer };
