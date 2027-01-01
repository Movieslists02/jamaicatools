import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import AppRoutes from "./routes/AppRoutes";
import Business from "./pages/Business.jsx";
import Home from "./pages/Home.jsx";
import Tools from "./pages/Tools.jsx";
import ToolDetails from "./pages/ToolDetails.jsx";
import Blog from "./pages/Blog.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import FAQ from "./pages/FAQ.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import CookiePolicy from "./pages/CookiePolicy.jsx";
import Disclaimer from "./pages/Disclaimer.jsx";
import Accessibility from "./pages/Accessibility.jsx";
import AIUsagePolicy from "./pages/AIUsagePolicy.jsx";
import NotFound from "./pages/NotFound.jsx";

const pages = { Home, Tools, Business, ToolDetails, Blog, BlogPost, About, Contact, FAQ, Privacy, Terms, CookiePolicy, Disclaimer, Accessibility, AIUsagePolicy, NotFound };
export function render(pathname) {
  return renderToString(<html lang="en"><head></head><body><HelmetProvider><StaticRouter location={pathname}><AppRoutes pages={pages} /></StaticRouter></HelmetProvider></body></html>);
}
