import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Wallet,
  Target,
  FileText,
  ShieldCheck,
  Smartphone,
  Users,
  DollarSign,
  ArrowRightCircle,
  Menu,
  X,
  Star,
  HelpCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Landing page:
 * - responsive
 * - mobile collapsible menu
 * - smooth scroll to anchors with header offset
 * - simple framer-motion entrance animations per section
 * - modals for Features, About, Pricing, and Blog buttons in header on hover/click
 */

const sectionMotion = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
};

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [modal, setModal] = useState({ open: false, section: null });

  // Refs for header buttons
  const featuresDesktopRef = useRef(null);
  const aboutDesktopRef = useRef(null);
  const pricingDesktopRef = useRef(null);
  const blogDesktopRef = useRef(null);
  const featuresMobileRef = useRef(null);
  const aboutMobileRef = useRef(null);
  const pricingMobileRef = useRef(null);
  const blogMobileRef = useRef(null);

  // Close modal and menu on ESC key
  useEffect(() => {
    setIsMounted(true);
    function onKey(e) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setModal({ open: false, section: null });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Handle hover and click for modals
  useEffect(() => {
    const buttons = [
      { ref: featuresDesktopRef, section: "features" },
      { ref: aboutDesktopRef, section: "about" },
      { ref: pricingDesktopRef, section: "pricing" },
      { ref: blogDesktopRef, section: "blog" },
      { ref: featuresMobileRef, section: "features" },
      { ref: aboutMobileRef, section: "about" },
      { ref: pricingMobileRef, section: "pricing" },
      { ref: blogMobileRef, section: "blog" },
    ];

    const handleMouseEnter = (section) => {
      setModal({ open: true, section });
    };

    const handleClick = (section) => {
      setModal({ open: true, section });
    };

    buttons.forEach(({ ref, section }) => {
      const el = ref.current;
      if (el) {
        el.addEventListener("mouseenter", () => handleMouseEnter(section));
        el.addEventListener("click", (e) => {
          e.preventDefault(); // Prevent scroll on click to allow modal
          handleClick(section);
        });
      }
    });

    return () => {
      buttons.forEach(({ ref }) => {
        const el = ref.current;
        if (el) {
          el.removeEventListener("mouseenter", () => {});
          el.removeEventListener("click", () => {});
        }
      });
    };
  }, []);

  // Smooth scroll to section id with header offset
  const headerOffset = 80;
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
    setMenuOpen(false);
    setModal({ open: false, section: null }); // Close modal on scroll
  }

  // Modal content based on section
  const modalContent = {
    features: {
      title: "Explore Our Features",
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Discover how MoneyMap empowers you to manage your finances with ease.
          </p>
          <ul className="text-gray-600 dark:text-gray-300 space-y-2">
            <li>✓ Real-time expense tracking</li>
            <li>✓ Customizable budget plans</li>
            <li>✓ Detailed financial insights</li>
            <li>✓ Secure data encryption</li>
          </ul>
        </div>
      ),
    },
    about: {
      title: "About MoneyMap",
      content: (
        <p className="text-gray-600 dark:text-gray-300">
          MoneyMap is designed to simplify personal finance with intuitive tools
          and expert-backed solutions. Our mission is to help you achieve
          financial freedom.
        </p>
      ),
    },
    pricing: {
      title: "Pricing Plans",
      content: (
        <p className="text-gray-600 dark:text-gray-300">
          Choose a plan that fits your needs, from our free basic plan to premium
          options with advanced features and support.
        </p>
      ),
    },
    blog: {
      title: "Latest Insights",
      content: (
        <p className="text-gray-600 dark:text-gray-300">
          Stay informed with our expert articles on budgeting, saving, and
          investing to make smarter financial decisions.
        </p>
      ),
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Modal */}
      <AnimatePresence>
        {modal.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
            onClick={() => setModal({ open: false, section: null })}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">
                  {modalContent[modal.section]?.title}
                </h3>
                <button
                  onClick={() => setModal({ open: false, section: null })}
                  className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <X size={20} />
                </button>
              </div>
              {modalContent[modal.section]?.content}
              <div className="mt-6 text-center">
                <button
                  onClick={() => {
                    setModal({ open: false, section: null });
                    scrollToId(modal.section); // Scroll to section after closing
                  }}
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <header className="w-full px-4 sm:px-6 py-3 flex justify-between items-center bg-white dark:bg-gray-800 shadow fixed top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold text-emerald-600">
            MONEYMAP
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 text-gray-600 dark:text-gray-300">
          <button
            ref={featuresDesktopRef}
            onClick={() => scrollToId("features")}
            className="hover:text-emerald-600"
          >
            Features
          </button>
          <button
            ref={aboutDesktopRef}
            onClick={() => scrollToId("about")}
            className="hover:text-emerald-600"
          >
            About
          </button>
          <button
            ref={pricingDesktopRef}
            onClick={() => scrollToId("pricing")}
            className="hover:text-emerald-600"
          >
            Pricing
          </button>
          <button
            ref={blogDesktopRef}
            onClick={() => scrollToId("blog")}
            className="hover:text-emerald-600"
          >
            Blog
          </button>
          <button
            onClick={() => scrollToId("contact")}
            className="hover:text-emerald-600"
          >
            Contact
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden md:inline-block px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700"
          >
            Get Started
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => setMenuOpen((s) => !s)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute top-14 left-0 right-0 bg-white dark:bg-gray-800 shadow-md md:hidden z-40"
            >
              <div className="flex flex-col gap-3 p-4">
                <button
                  ref={featuresMobileRef}
                  onClick={() => scrollToId("features")}
                  className="text-left"
                >
                  Features
                </button>
                <button
                  ref={blogMobileRef}
                  onClick={() => scrollToId("blog")}
                  className="text-left"
                >
                  Blog
                </button>
                <button
                  ref={aboutMobileRef}
                  onClick={() => scrollToId("about")}
                  className="text-left"
                >
                  About
                </button>
                <button
                  ref={pricingMobileRef}
                  onClick={() => scrollToId("pricing")}
                  className="text-left"
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToId("contact")}
                  className="text-left"
                >
                  Contact
                </button>
                <Link
                  to="/login"
                  className="mt-2 px-4 py-2 rounded-lg bg-emerald-600 text-white text-center"
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page content */}
      <main className="w-full">
        {/* Hero */}
        <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 pt-24 pb-12">
          <motion.div
            initial="hidden"
            animate="show"
            variants={sectionMotion}
            transition={{ duration: 0.4 }}
            className="text-center md:text-left max-w-xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
              Take Control of Your{" "}
              <span className="text-emerald-600">Finances</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Track expenses, set budgets, manage accounts, and make smarter
              financial decisions with MoneyMap.
            </p>
            <div className="flex gap-3 justify-center md:justify-start">
              <Link
                to="/signup"
                className="px-6 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
              >
                Start Free
              </Link>
              <button
                onClick={() => scrollToId("features")}
                className="px-6 py-3 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                Learn More
              </button>
              <Link
                to="/dashboard"
                className="px-6 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
              >
                Dashboard
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={sectionMotion}
            transition={{ duration: 0.45 }}
            className="mb-8 md:mb-0"
          >
            <img
              src="/dashboardpreview.png"
              alt="Dashboard preview"
              className="w-full max-w-md rounded-2xl shadow-lg"
            />
          </motion.div>
        </section>

        {/* Features */}
        <motion.section
          id="features"
          className="px-6 md:px-20 py-16 bg-gray-50 dark:bg-gray-900"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold text-center mb-12"
          >
            Powerful Features
          </motion.h3>
          <motion.div
            variants={sectionMotion}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <FeatureCard
              icon={<Wallet className="w-8 h-8 text-emerald-600" />}
              title="Manage Accounts"
              desc="Track multiple accounts and balances in one place."
            />
            <FeatureCard
              icon={<Target className="w-8 h-8 text-emerald-600" />}
              title="Set Budgets"
              desc="Stay on top of your spending and save smarter."
            />
            <FeatureCard
              icon={<BarChart className="w-8 h-8 text-emerald-600" />}
              title="Analytics & Reports"
              desc="Gain insights with detailed charts and reports."
            />
            <FeatureCard
              icon={<FileText className="w-8 h-8 text-emerald-600" />}
              title="Track Bills"
              desc="Never miss a due date with bill reminders."
            />
            <FeatureCard
              icon={<ShieldCheck className="w-8 h-8 text-emerald-600" />}
              title="Secure & Private"
              desc="Your financial data is encrypted and safe with us."
            />
            <FeatureCard
              icon={<Smartphone className="w-8 h-8 text-emerald-600" />}
              title="Mobile Friendly"
              desc="Access your finances anytime, anywhere, on any device."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8 text-emerald-600" />}
              title="Collaboration"
              desc="Manage shared budgets with family or business partners."
            />
            <FeatureCard
              icon={<DollarSign className="w-8 h-8 text-emerald-600" />}
              title="Smart Savings"
              desc="AI-powered insights to help you save more money."
            />
          </motion.div>
        </motion.section>

        {/* About */}
        <motion.section
          id="about"
          className="px-6 md:px-20 py-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold text-center mb-6"
          >
            About MoneyMap
          </motion.h3>
          <motion.p
            variants={sectionMotion}
            className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto text-center"
          >
            MoneyMap was built to simplify personal finance. With a team of
            experts in finance and technology, we’re committed to providing
            tools that empower individuals to understand their money better,
            reduce debt, and grow wealth over time.
          </motion.p>
        </motion.section>

        {/* How it works */}
        <motion.section
          id="how"
          className="px-6 md:px-20 py-16 bg-gray-50 dark:bg-gray-900"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold text-center mb-12"
          >
            How It Works
          </motion.h3>
          <motion.div
            variants={sectionMotion}
            className="grid md:grid-cols-3 gap-8"
          >
            <StepCard
              number="1"
              title="Sign Up"
              desc="Create your free account in minutes."
            />
            <StepCard
              number="2"
              title="Connect Accounts"
              desc="Securely link your bank and credit cards."
            />
            <StepCard
              number="3"
              title="Track & Grow"
              desc="Get insights and grow your financial health."
            />
          </motion.div>
        </motion.section>

        {/* Articles (Blog) */}
        <motion.section
          id="blog"
          className="px-6 md:px-20 py-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold text-center mb-12"
          >
            Latest Articles
          </motion.h3>
          <motion.div
            variants={sectionMotion}
            className="grid md:grid-cols-3 gap-8"
          >
            <ArticleCard
              title="5 Ways to Save More Each Month"
              desc="Simple budgeting tricks that can boost your savings."
            />
            <ArticleCard
              title="How to Pay Off Debt Faster"
              desc="Proven strategies to get debt-free sooner."
            />
            <ArticleCard
              title="Investing 101: A Beginner’s Guide"
              desc="Understand the basics of growing your wealth."
            />
            <ArticleCard
              title="Budgeting for Families"
              desc="Practical tips to manage household expenses wisely."
            />
            <ArticleCard
              title="Credit Scores Demystified"
              desc="Understand what affects your credit and how to improve it."
            />
          </motion.div>
        </motion.section>

        {/* Testimonials */}
        <motion.section
          id="testimonials"
          className="px-6 md:px-20 py-16 bg-gray-50 dark:bg-gray-900"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold text-center mb-12"
          >
            What Our Users Say
          </motion.h3>
          <motion.div
            variants={sectionMotion}
            className="grid md:grid-cols-3 gap-8"
          >
            <TestimonialCard
              name="Sarah J."
              text="MoneyMap completely changed the way I budget. I’ve saved over $5,000 this year!"
            />
            <TestimonialCard
              name="David K."
              text="The analytics dashboard gives me insights I never had before. Super helpful!"
            />
            <TestimonialCard
              name="Emily R."
              text="Bill reminders saved me from late fees. This app is a game changer."
            />
          </motion.div>
        </motion.section>

        {/* Pricing */}
        <motion.section
          id="pricing"
          className="px-6 md:px-20 py-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold text-center mb-12"
          >
            Choose Your Plan
          </motion.h3>
          <motion.div
            variants={sectionMotion}
            className="grid md:grid-cols-3 gap-8"
          >
            <PricingCard
              plan="Free"
              price="$0"
              features={["Basic budgeting", "Track expenses", "Bill reminders"]}
            />
            <PricingCard
              plan="Pro"
              price="$9/mo"
              features={[
                "Advanced analytics",
                "Unlimited accounts",
                "Priority support",
              ]}
            />
            <PricingCard
              plan="Enterprise"
              price="Custom"
              features={[
                "Team access",
                "Custom integrations",
                "Dedicated support",
              ]}
            />
          </motion.div>
        </motion.section>

        {/* FAQ */}
        <motion.section
          id="faq"
          className="px-6 md:px-20 py-16 bg-gray-50 dark:bg-gray-900"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold text-center mb-12"
          >
            Frequently Asked Questions
          </motion.h3>
          <motion.div
            variants={sectionMotion}
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            <FAQ
              question="Is MoneyMap free?"
              answer="Yes — our basic plan is free forever; premium features are optional."
            />
            <FAQ
              question="Is my data safe?"
              answer="We use bank-grade encryption and strict privacy policies."
            />
            <FAQ
              question="Do you have a mobile app?"
              answer="Yes—MoneyMap works great on mobile and desktop."
            />
            <FAQ
              question="Can I use it with family?"
              answer="Yes, you can invite family members and share budgets."
            />
            <FAQ
              question="How do I start?"
              answer="Sign up, connect accounts, and start tracking your finances in minutes."
            />
          </motion.div>
        </motion.section>

        {/* Contact */}
        <motion.section
          id="contact"
          className="px-6 md:px-20 py-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold text-center mb-6"
          >
            Get in Touch
          </motion.h3>
          <motion.div
            variants={sectionMotion}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="mb-4 text-gray-600 dark:text-gray-300">
              Have questions or feedback? Reach out to us anytime.
            </p>
            <a
              href="mailto:support@moneymap.com"
              className="px-6 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
            >
              support@moneymap.com
            </a>
          </motion.div>
        </motion.section>

        {/* CTA */}
        <motion.section
          className="px-6 md:px-20 py-16 text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={sectionMotion}
            className="text-3xl font-bold mb-6"
          >
            Ready to master your money?
          </motion.h3>
          <Link
            to="/signup"
            className="px-8 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
          >
            Get Started Free
          </Link>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="px-6 border-t border-gray-700 md:px-20 py-12 bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-emerald-500 mb-4">
              With MONEYMAP
            </h2>
            <p className="text-gray-400 text-sm mb-4">
              Smart tools to track, budget, and grow your money with confidence.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-emerald-400"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557a9.83 9.83 0 0 1-2.828.775A4.932..." />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-emerald-400"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761..." />
                </svg>
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="hover:text-emerald-400"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 .297c-6.63..." />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {/* Company */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    Press
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">
                Resources
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    Guides
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-gray-700 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} MoneyMap. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/* ---------------- reusable components ---------------- */

function FeatureCard({ icon, title, desc }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={sectionMotion}
      className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition"
    >
      <div className="mb-4">{icon}</div>
      <h4 className="font-semibold text-lg mb-2">{title}</h4>
      <p className="text-gray-600 dark:text-gray-300 text-sm">{desc}</p>
    </motion.div>
  );
}

function StepCard({ number, title, desc }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition text-center">
      <div className="text-emerald-600 font-bold text-2xl mb-4">{number}</div>
      <h4 className="font-semibold text-lg mb-2">{title}</h4>
      <p className="text-gray-600 dark:text-gray-300 text-sm">{desc}</p>
    </div>
  );
}

function ArticleCard({ title, desc }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition"
    >
      <h4 className="font-semibold text-lg mb-2">{title}</h4>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{desc}</p>
      <a
        href="#"
        className="text-emerald-600 font-medium inline-flex items-center gap-2"
      >
        Read More <ArrowRightCircle size={16} />
      </a>
    </motion.article>
  );
}

function TestimonialCard({ name, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition"
    >
      <div className="mb-3 text-yellow-500 flex justify-center">
        <Star size={20} />
      </div>
      <p className="italic text-gray-600 dark:text-gray-300 mb-4">“{text}”</p>
      <h4 className="font-semibold text-center">{name}</h4>
    </motion.div>
  );
}

function PricingCard({ plan, price, features }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition flex flex-col"
    >
      <h4 className="font-bold text-lg mb-2">{plan}</h4>
      <p className="text-3xl font-bold mb-4">{price}</p>
      <ul className="text-gray-600 dark:text-gray-300 flex-1 space-y-2 mb-6">
        {features.map((f, i) => (
          <li key={i}>✓ {f}</li>
        ))}
      </ul>
      <Link
        to="/signup"
        className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700"
      >
        Choose {plan}
      </Link>
    </motion.div>
  );
}

function FAQ({ question, answer }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow"
    >
      <h4 className="font-semibold mb-2">{question}</h4>
      <p className="text-gray-600 dark:text-gray-300 text-sm">{answer}</p>
    </motion.div>
  );
}