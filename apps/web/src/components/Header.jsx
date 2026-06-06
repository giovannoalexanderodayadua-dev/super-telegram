import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Header = () => {
  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Showcase', href: '#showcase' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <img 
              src="https://horizons-cdn.hostinger.com/b7c1d3e5-eb72-4fa6-b226-4b2572344a7c/05df6652baf89513ec0e2180d98bc5e3.png" 
              alt="maz logo"
              className="h-10 w-10 object-contain"
            />
            <span className="text-2xl font-bold text-foreground">maz</span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Profile Avatar */}
          <Avatar className="h-10 w-10 rounded-full">
            <AvatarImage src="" alt="User profile" />
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
              MZ
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
};

export default Header;