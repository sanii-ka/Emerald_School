import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import ChromaGrid from '../components/ChromaGrid';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from '../components/MotionPrimitives';
import './EventCarousel.css';

const galleryItems = [
  {
    title: 'Campus Life',
    subtitle: 'A vibrant place to learn',
    accent: '#72c7a6',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Activity Room',
    subtitle: 'Creativity and collaboration',
    accent: '#f6a85b',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Computer Lab',
    subtitle: 'Building digital skills',
    accent: '#66b6e8',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Classroom',
    subtitle: 'Learning together',
    accent: '#e98972',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Chemistry Lab',
    subtitle: 'Discovering through experiments',
    accent: '#b892ee',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Biology Lab',
    subtitle: 'Exploring the natural world',
    accent: '#70c99a',
    image:
      'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Physics Lab',
    subtitle: 'Ideas in motion',
    accent: '#f3bd55',
    image:
      'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Yoga',
    subtitle: 'Balance and wellbeing',
    accent: '#61c5c0',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Dance Room',
    subtitle: 'Movement and expression',
    accent: '#ef7fa7',
    image:
      'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Dance Performance',
    subtitle: 'Celebrating creativity',
    accent: '#d38fe0',
    image:
      'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Art Room',
    subtitle: 'Imagination in color',
    accent: '#ff9a68',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'School Ground',
    subtitle: 'Space to play and grow',
    accent: '#a5ce64',
    image:
      'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Football Ground',
    subtitle: 'Teamwork on the field',
    accent: '#80c871',
    image:
      'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Cricket Ground',
    subtitle: 'Game day',
    accent: '#e6bf5b',
    image:
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Kho-Kho Ground',
    subtitle: 'Speed and strategy',
    accent: '#66b6e8',
    image:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Kids Ground',
    subtitle: 'Playful beginnings',
    accent: '#f39b67',
    image:
      'https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Exercise Ground',
    subtitle: 'Active minds and bodies',
    accent: '#68c6aa',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Digital Theatre',
    subtitle: 'Learning on the big screen',
    accent: '#aa91ef',
    image:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=700&q=80',
  },
];

const galleryHighlights = [
  {
    title: 'Campus & Facilities',
    description:
      'Snapshots of our classrooms, laboratories, library, and open spaces at Emerald Heights School, Akola.',
  },
  {
    title: 'Everyday Learning',
    description:
      'Capturing students engaged in interactive lessons, group projects, and hands-on activities.',
  },
  {
    title: 'Community Moments',
    description:
      'Celebrating the warmth, discipline, and camaraderie that define our school culture.',
  },
];

export default function PhotoGallery({ onOpenEnquiry }) {
  return (
    <div className="ec-page-wrapper">
      <InnerNavbar onOpenEnquiry={onOpenEnquiry} />

      <section className="ec-hero-banner ehs-banner-ambient">
        <div className="ec-hero-inner">
          <Reveal variant="fadeUp" immediate>
            <span className="ec-hero-eyebrow">Events &amp; Campus</span>
          </Reveal>
          <TextReveal text="Photo Gallery" as="h1" className="ec-hero-title" immediate delay={0.05} />
          <AnimatedDivider delay={0.14} color="var(--ehs-gold-bright)" />
          <Reveal variant="fadeUp" immediate delay={0.18}>
            <p className="ec-hero-subtitle" style={{ marginTop: '14px' }}>
              Explore vibrant moments from classrooms, campus facilities, and everyday student life at
              Emerald Heights School, Akola.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="ec-main-container">
        <Reveal variant="fadeUp" immediate delay={0.12} className="ec-carousel-card">
          <ChromaGrid items={galleryItems} columns={3} radius={260} />
        </Reveal>

        <StaggerGroup className="ec-info-strip" stagger={0.09} safe>
          {galleryHighlights.map((item) => (
            <StaggerItem key={item.title} className="ec-info-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
