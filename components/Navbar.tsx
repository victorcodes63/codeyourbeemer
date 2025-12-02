"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { TuningIcon, DiagnosticsIcon, PartsIcon, MaintenanceIcon, CustomBuildsIcon } from "./ServiceIcons";

// Logical arrangement: Home → About → Services → Contact
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/contact", label: "Contact" },
];

const servicesLinks = [
  { 
    href: "/services#tuning", 
    label: "ECU/TCU Tuning",
    icon: TuningIcon,
    color: "from-m-blue to-m-light-blue"
  },
  { 
    href: "/services#diagnostics", 
    label: "Diagnostics & Coding",
    icon: DiagnosticsIcon,
    color: "from-m-light-blue to-cool-cyan"
  },
  { 
    href: "/services#parts", 
    label: "Performance Parts",
    icon: PartsIcon,
    color: "from-m-red to-turbo-red"
  },
  { 
    href: "/services#maintenance", 
    label: "Maintenance",
    icon: MaintenanceIcon,
    color: "from-m-blue to-electric-blue"
  },
  { 
    href: "/services#custom", 
    label: "Custom Builds",
    icon: CustomBuildsIcon,
    color: "from-m-light-blue to-m-blue"
  },
];

// Throttle function for performance
function throttle<T extends (...args: any[]) => void>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Optimized scroll handler with throttling
  const handleScroll = useCallback(
    throttle(() => {
      const currentScrollY = window.scrollY;
      
      // Show/hide navbar on scroll
      if (currentScrollY < 10) {
        setIsVisible(true);
        setIsScrolled(false);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide navbar
        setIsVisible(false);
        setIsScrolled(true);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
        setIsScrolled(true);
      }
      
      setLastScrollY(currentScrollY);
    }, 100),
    [lastScrollY]
  );

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    if (isServicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isServicesOpen]);

  // Close mobile menu on route change - immediate cleanup
  useEffect(() => {
    // Immediately close menus to prevent animation conflicts
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [pathname]);

  // Handle link clicks - close menus immediately
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") {
        return pathname === "/";
      }
      return pathname.startsWith(href);
    },
    [pathname]
  );

  const isServicesActive = pathname === "/services" || servicesLinks.some(link => pathname.includes(link.href));

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ 
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ 
          duration: 0.3, 
          ease: [0.4, 0, 0.2, 1],
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "glass-strong py-2.5 md:py-3 shadow-xl backdrop-blur-2xl border-b border-metallic-silver/10"
            : "bg-transparent py-3 md:py-4"
        }`}
        style={{
          willChange: "transform",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center space-x-2 group relative z-10"
              aria-label="CodeYourBeemer Home"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative h-8 md:h-10 w-auto"
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Image
                  src="/logos/cyb_logo.png"
                  alt="CodeYourBeemer Logo"
                  width={120}
                  height={40}
                  className="object-contain h-full w-auto rounded-lg"
                  priority
                  quality={90}
                  sizes="(max-width: 768px) 100px, 120px"
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation - Centered Layout */}
            <nav 
              className="hidden lg:flex items-center space-x-1 xl:space-x-2"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                const isServices = link.href === "/services";
                
                if (isServices) {
                  return (
                    <div 
                      key={link.href}
                      ref={servicesRef}
                      className="relative"
                      onMouseEnter={() => setIsServicesOpen(true)}
                      onMouseLeave={() => setIsServicesOpen(false)}
                    >
                      <button
                        className={`relative px-4 xl:px-5 py-2 text-sm font-medium transition-all duration-300 rounded-lg group flex items-center space-x-1 ${
                          isServicesActive
                            ? "text-pearl-white"
                            : "text-metallic-silver hover:text-pearl-white"
                        }`}
                        aria-expanded={isServicesOpen}
                        aria-haspopup="true"
                      >
                        <span>{link.label}</span>
                        <ChevronDown 
                          size={14} 
                          className={`transition-transform duration-300 ${
                            isServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                        
                        {/* Active indicator */}
                        {isServicesActive && (
                          <div className="absolute inset-0 bg-m-blue/20 rounded-lg" />
                        )}
                        
                        {/* Hover underline */}
                        <motion.span
                          className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                            isServicesActive ? "bg-m-blue" : "bg-m-light-blue"
                          } origin-left`}
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                      </button>
                    </div>
                  );
                }
                
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`relative px-4 xl:px-5 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                      active
                        ? "text-pearl-white"
                        : "text-metallic-silver hover:text-pearl-white"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className="relative z-10">{link.label}</span>
                    
                    {/* Active indicator */}
                    {active && (
                      <div className="absolute inset-0 bg-m-blue/20 rounded-lg" />
                    )}
                    
                    {/* Hover underline */}
                    <motion.span
                      className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                        active ? "bg-m-blue" : "bg-m-light-blue"
                      } origin-left`}
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  </Link>
                );
              })}
            </nav>
              
            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/contact"
                onClick={handleLinkClick}
                className="ml-4 px-5 xl:px-6 py-2.5 bg-m-blue hover:bg-m-light-blue text-white font-medium text-sm rounded-lg transition-all duration-300 hover:glow-blue relative overflow-hidden group"
              >
                <span className="relative z-10">Book Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-m-blue to-m-light-blue rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 -mr-2 text-metallic-silver hover:text-pearl-white transition-colors relative z-50 touch-manipulation rounded-lg hover:bg-graphite-grey/50"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Services Dropdown - Container Width (Logo to Book Now) */}
          <AnimatePresence mode="wait" key={pathname}>
            {isServicesOpen && (
              <motion.div
                key={`services-dropdown-${pathname}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-xl border border-metallic-silver/30 shadow-2xl overflow-hidden z-50"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {servicesLinks.map((serviceLink, index) => {
                      const Icon = serviceLink.icon;
                      return (
                        <Link
                          key={serviceLink.href}
                          href={serviceLink.href}
                          className="group relative p-4 rounded-lg transition-all duration-300 hover:bg-graphite-grey/50 border border-transparent hover:border-metallic-silver/30"
                        >
                          <div className="flex flex-col items-center text-center space-y-3">
                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${serviceLink.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-sm font-medium text-metallic-silver group-hover:text-pearl-white transition-colors">
                              {serviceLink.label}
                            </span>
                          </div>
                          <motion.div
                            className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${serviceLink.color} rounded-full origin-center`}
                            initial={{ scaleX: 0 }}
                            whileHover={{ scaleX: 1 }}
                            transition={{ duration: 0.3 }}
                          />
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-6 pt-6 border-t border-metallic-silver/20">
                    <Link
                      href="/services"
                      className="flex items-center justify-center space-x-2 text-sm font-medium text-m-blue hover:text-m-light-blue transition-colors group"
                    >
                      <span>View All Services</span>
                      <motion.span
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        →
                      </motion.span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence mode="wait" key={pathname}>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key={`backdrop-${pathname}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-40 lg:hidden bg-carbon-black/95 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
            
            {/* Menu Panel */}
            <motion.div
              key={`menu-panel-${pathname}`}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ 
                type: "spring", 
                damping: 30, 
                stiffness: 300,
              }}
              className="fixed top-0 right-0 h-full w-full max-w-sm z-50 lg:hidden glass-strong border-l border-metallic-silver/20 overflow-y-auto rounded-l-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between p-6 border-b border-metallic-silver/20">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="relative h-8 w-auto">
                    <Image
                      src="/logos/cyb_logo.png"
                      alt="CodeYourBeemer Logo"
                      width={120}
                      height={40}
                      className="object-contain h-full w-auto rounded-lg"
                      quality={90}
                    />
                  </div>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-metallic-silver hover:text-pearl-white transition-colors rounded-lg hover:bg-graphite-grey/50"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Mobile Menu Links - Logical Order */}
              <nav className="flex flex-col p-6 space-y-2" aria-label="Mobile navigation">
                {navLinks.map((link, index) => {
                  const active = isActive(link.href);
                  const isServices = link.href === "/services";
                  
                  if (isServices) {
                    return (
                      <div
                        key={link.href}
                      >
                        <button
                          onClick={() => setIsServicesOpen(!isServicesOpen)}
                          className={`w-full flex items-center justify-between px-4 py-3 text-lg font-medium rounded-lg transition-all duration-300 ${
                            isServicesActive
                              ? "text-pearl-white bg-m-blue/20 border-l-4 border-m-blue"
                              : "text-metallic-silver hover:text-pearl-white hover:bg-graphite-grey/50"
                          }`}
                        >
                          <span>{link.label}</span>
                          <ChevronDown 
                            size={20} 
                            className={`transition-transform duration-300 ${
                              isServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        
                        <AnimatePresence>
                          {isServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 pt-2 space-y-1">
                                {servicesLinks.map((serviceLink) => {
                                  const Icon = serviceLink.icon;
                                  return (
                                    <Link
                                      key={serviceLink.href}
                                      href={serviceLink.href}
                                      onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setIsServicesOpen(false);
                                      }}
                                      className="flex items-center space-x-2 px-4 py-2.5 text-base text-metallic-silver hover:text-pearl-white hover:bg-graphite-grey/50 rounded-lg transition-all duration-200"
                                    >
                                      <Icon className="w-5 h-5" />
                                      <span>{serviceLink.label}</span>
                                    </Link>
                                  );
                                })}
                                <Link
                                  href="/services"
                                  onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setIsServicesOpen(false);
                                  }}
                                  className="block px-4 py-2.5 text-base font-medium text-m-blue hover:text-m-light-blue hover:bg-m-blue/10 rounded-lg transition-all duration-200 mt-2"
                                >
                                  View All Services →
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }
                  
                  return (
                    <div key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block px-4 py-3 text-lg font-medium rounded-lg transition-all duration-300 ${
                          active
                            ? "text-pearl-white bg-m-blue/20 border-l-4 border-m-blue"
                            : "text-metallic-silver hover:text-pearl-white hover:bg-graphite-grey/50"
                        }`}
                        aria-current={active ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </div>
                  );
                })}
                
                {/* Mobile CTA */}
                <div className="pt-4">
                  <Link
                    href="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full px-6 py-3.5 bg-m-blue hover:bg-m-light-blue text-white font-medium text-center rounded-lg transition-all duration-300 hover:glow-blue"
                  >
                    Book Now
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
