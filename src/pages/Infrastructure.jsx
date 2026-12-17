import { useState } from 'react';
import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import './Infrastructure.css';

const infrastructureItems = [
  {
    title: 'ACTIVITY ROOM',
    image: '/images/infra-activity.jpg',
    fallback:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'COMPUTER LAB',
    image: '/images/infra-computer.jpg',
    fallback:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'CLASS ROOM',
    image: '/images/infra-classroom.jpg',
    fallback:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'CHEMISTRY LAB',
    image: '/images/infra-chemistry.jpg',
    fallback:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'BIOLOGY LAB',
    image: '/images/infra-biology.jpg',
    fallback:
      'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'PHYSICS LAB',
    image: '/images/infra-physics.jpg',
    fallback:
      'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'YOGA',
    image: '/images/infra-yoga.jpg',
    fallback:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'DANCE ROOM',
    image: '/images/infra-dance1.jpg',
    fallback:
      'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'DANCE ROOM',
    image: '/images/infra-dance2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'ART ROOM',
    image: '/images/infra-art.jpg',
    fallback:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'GROUND',
    image: '/images/infra-ground.jpg',
    fallback:
      'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'FOOTBALL GROUND',
    image: '/images/infra-football.jpg',
    fallback:
      'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'CRICKET GROUND',
    image: '/images/infra-cricket.jpg',
    fallback:
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'KHO-KHO GROUND',
    image: '/images/infra-khokho.jpg',
    fallback:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'KIDS GROUND',
    image: '/images/infra-kids.jpg',
    fallback:
      'https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'EXCERCISE GROUND',
    image: '/images/infra-exercise.jpg',
    fallback:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'DIGITAL THEATRE',
    image: '/images/infra-theatre.jpg',
    fallback:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=700&q=80',
  },
];

export default function Infrastructure({ onOpenEnquiry }) {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <InnerNavbar
        pageTitle="INFRASTRUCTURE"
        activeMenu="ABOUT US"
        onOpenEnquiry={onOpenEnquiry}
      />

      <main className="infra-main-content">
        <div className="infra-container">
          <div className="infra-grid">
            {infrastructureItems.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="infra-card"
                onClick={() => setSelectedItem(item)}
              >
                <div className="infra-img-box">
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = item.fallback;
                    }}
                  />
                </div>
                <p className="infra-caption">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {selectedItem && (
        <div className="infra-lightbox" onClick={() => setSelectedItem(null)}>
          <img
            src={selectedItem.image}
            alt={selectedItem.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = selectedItem.fallback;
            }}
          />
          <p className="infra-lightbox-title">{selectedItem.title}</p>
        </div>
      )}

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </>
  );
}