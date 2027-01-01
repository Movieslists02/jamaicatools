import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";


const LazyHome = lazy(() => import("../pages/Home"));
const LazyBusiness = lazy(() => import("../pages/Business"));
const LazyTools = lazy(() => import("../pages/Tools"));
const LazyToolDetails = lazy(() => import("../pages/ToolDetails"));
const LazyBlog = lazy(() => import("../pages/Blog"));
const LazyBlogPost = lazy(() => import("../pages/BlogPost"));
const LazyAbout = lazy(() => import("../pages/About"));
const LazyContact = lazy(() => import("../pages/Contact"));
const LazyFAQ = lazy(() => import("../pages/FAQ"));
const LazyPrivacy = lazy(() => import("../pages/Privacy"));
const LazyTerms = lazy(() => import("../pages/Terms"));
const LazyCookiePolicy = lazy(() => import("../pages/CookiePolicy"));
const LazyDisclaimer = lazy(() => import("../pages/Disclaimer"));
const LazyAccessibility = lazy(() => import("../pages/Accessibility"));
const LazyAIUsagePolicy = lazy(() => import("../pages/AIUsagePolicy"));
const LazyNotFound = lazy(() => import("../pages/NotFound"));

function PageLoader() {
  return (
    <div
      className="flex min-h-[55vh] items-center justify-center bg-slate-50 px-4"
      role="status"
      aria-live="polite"
    >
      <div className="text-center">
        <div
          aria-hidden="true"
          className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-green-700"
        />

        <p className="mt-4 font-semibold text-slate-700">
          Loading JamaicaTools...
        </p>
      </div>
    </div>
  );
}

function AppRoutes({ pages = {} }) {
  const Home = pages.Home || LazyHome;
  const Tools = pages.Tools || LazyTools;
  const Business = pages.Business || LazyBusiness;
  const ToolDetails = pages.ToolDetails || LazyToolDetails;
  const Blog = pages.Blog || LazyBlog;
  const BlogPost = pages.BlogPost || LazyBlogPost;
  const About = pages.About || LazyAbout;
  const Contact = pages.Contact || LazyContact;
  const FAQ = pages.FAQ || LazyFAQ;
  const Privacy = pages.Privacy || LazyPrivacy;
  const Terms = pages.Terms || LazyTerms;
  const CookiePolicy = pages.CookiePolicy || LazyCookiePolicy;
  const Disclaimer = pages.Disclaimer || LazyDisclaimer;
  const Accessibility = pages.Accessibility || LazyAccessibility;
  const AIUsagePolicy = pages.AIUsagePolicy || LazyAIUsagePolicy;
  const NotFound = pages.NotFound || LazyNotFound;

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/tools" element={<Tools />} />
          <Route path="/business" element={<Business />} />
          <Route path="/tools/:slug" element={<ToolDetails />} />

          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />

          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/ai-policy" element={<AIUsagePolicy />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
