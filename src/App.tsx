import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Storytelling from './components/Storytelling';
import FeaturedCollections from './components/FeaturedCollections';
import WhyChoose from './components/WhyChoose';
import Reviews from './components/Reviews';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <main className="bg-theme text-theme min-h-screen transition-colors duration-500">
        <Navigation />
        <div id="home"><Hero /></div>
        <div id="story"><Storytelling /></div>
        <div id="collections"><FeaturedCollections /></div>
        <WhyChoose />
        <div id="reviews"><Reviews /></div>
        <div id="about"><About /></div>
        <div id="contact"><Contact /></div>
        <Footer />
      </main>
    </ThemeProvider>
  );
}
