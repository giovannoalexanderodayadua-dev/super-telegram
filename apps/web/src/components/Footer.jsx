import React from 'react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Pricing',
      links: ['Free', 'Pro', 'Enterprise']
    },
    {
      title: 'Company',
      links: ['About', 'Blog', 'Careers']
    },
    {
      title: 'Help',
      links: ['Docs', 'Support', 'FAQ']
    }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Brand Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <img 
              src="https://horizons-cdn.hostinger.com/b7c1d3e5-eb72-4fa6-b226-4b2572344a7c/05df6652baf89513ec0e2180d98bc5e3.png" 
              alt="maz logo"
              className="h-8 w-8 object-contain"
            />
            <span className="text-xl font-bold text-foreground">maz</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Create amazing games with the power of AI. No coding required.
          </p>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {footerSections.map((section) => (
            <div key={section.title}>
              <span className="text-sm font-semibold text-foreground mb-4 block">
                {section.title}
              </span>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 maz. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;