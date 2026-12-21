import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import { Reveal, ImageReveal, TextReveal, AnimatedDivider } from '../components/MotionPrimitives';
import './LeadershipMessages.css';

const leaders = [
  {
    heading: "President's Message",
    image: '/images/president.jpg',
    fallback:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    alt: 'Thought President',
    salutation: 'Dear Esteemed Students, Parents, Faculty, and Supporters,',
    message: `As the President of EHS group of School , it is my honor and privilege to extend a warm welcome to each and every member of our esteemed community. At EHS group of School, we are more than just an educational institution; we are a family united by a shared commitment to excellence, integrity, and innovation. Our school stands as a beacon of hope, a bastion of learning, and a catalyst for positive change in the world. As we embark on this journey together, I am filled with a profound sense of optimism and excitement for the endless possibilities that lie ahead. Our school is not just a place of learning; it is a dynamic ecosystem where curiosity is nurtured, talents are honed, and dreams are transformed into reality. Emerald Group of School is a vibrant community where diversity is celebrated, empathy is encouraged, leadership is cultivated & rigorous Academic standards are maintained. From our vibrant extracurricular programs to our community service initiatives, we empower our students to become compassionate, responsible global citizens who are committed to making a positive impact on the world around them. As we look to the future, I am confident that the spirit of innovation, collaboration, and resilience that defines our school will continue to propel us forward. Together, let us embrace the challenges and opportunities that lie ahead, knowing that by working together, we can achieve greatness. Thank you for entrusting us with the education and development of your children. Together, let us continue to strive for excellence, inspire one another, and build a brighter future for generations to come.`,
    name: 'Mr. Sanjay Tulshan',
  },
  {
    heading: 'Director Message',
    image: '/images/director.jpg',
    fallback:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    alt: 'Thought Director',
    salutation: 'Dear Students, Parents, Guardians, Faculty, and Supporters,',
    message: `It is with immense pleasure and pride that I extend my warmest greetings to you as the Director of Emerald Group of School. At EHS group of Schools, we are more than just an educational institution; we are a community dedicated to nurturing the potential within each and every individual. Our mission is simple yet profound: to empower minds, foster creativity, and inspire lifelong learning. As we stand at the threshold of a new era, I am filled with optimism and excitement for the boundless opportunities that lie ahead. Our school is not merely a place of learning, but a hub of innovation, exploration, and growth. Here, students are encouraged to dream big, think boldly, and embrace the challenges that pave the way to success. At the heart of our educational philosophy lies a commitment to excellence in all facets of academic, social, and personal development. Through a dynamic curriculum, state-of-the-art facilities, and a dedicated team of educators, we strive to provide our students with the tools and resources they need to thrive in an ever-changing world. But our vision extends far beyond the confines of the classroom. EHS group of Schools is a vibrant ecosystem where diversity is celebrated, talents are nurtured, and leadership is cultivated. From our extracurricular activities to our community outreach programs, we instill in our students a sense of purpose, compassion, and global citizenship that will serve them well throughout their lives. Thank you for entrusting us with the privilege of educating and empowering your children. Together, we will continue to strive for excellence, embrace innovation, and make a positive impact on the world around us.`,
    name: 'Alpa Sanjay Tulshan',
  },
  {
    heading: "Principal's Message",
    image: '/images/principal.jpg',
    fallback:
      'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=200&q=80',
    alt: 'Thought Principal',
    salutation: 'Dear Students, Parents, Faculty, and Staff,',
    message: `It is with great pride and joy that I address you today as the Principal of Emerald Height School Our school stands as a beacon of excellence, a bastion of learning, and a nurturing haven for the growth and development of young minds. Every day, we witness the transformative power of education, as our students embark on journeys of discovery, exploration, and achievement. At EHS group of schools, we believe in fostering a culture of inclusivity, respect, and empowerment. I come to you with 35 plus years of experience As stewards of this esteemed institution, our dedicated faculty and staff work tirelessly to provide a supportive and enriching environment for every student. Through innovative teaching methods, personalized mentorship, and a plethora of extracurricular opportunities, we strive to unlock the full potential of each individual. Beyond academics, Emerald Group of schools is a vibrant tapestry of culture, talent, and community engagement. From our spirited events and competitions to our outreach initiatives and service projects, we instill in our students a sense of responsibility and empathy that extends far beyond the classroom walls. As we look to the future, I am filled with optimism and excitement for the continued growth and success of our school. Together, let us celebrate our achievements, embrace our challenges, and reaffirm our commitment to excellence in all endeavours. Thank you for entrusting us with the education and development of your children. Together, we will continue to soar to new heights and make Emerald Heights School a beacon of hope, inspiration, and pride for generations to come.`,
    name: 'Priya Bose',
  },
];

export default function LeadershipMessages({ onOpenEnquiry }) {
  return (
    <>
      <InnerNavbar
        pageTitle="LEADERSHIP MESSAGES"
        activeMenu="ABOUT US"
        onOpenEnquiry={onOpenEnquiry}
      />

      <main className="messages-main-content">
        <div className="messages-container">
          <div className="messages-page-intro">
            <Reveal variant="fadeUp" immediate>
              <span className="section-eyebrow">Guiding Visionaries</span>
            </Reveal>
            <TextReveal
              text="Leadership Messages"
              as="h1"
              className="messages-page-title"
              immediate
              delay={0.05}
            />
            <AnimatedDivider delay={0.18} />
          </div>

          {leaders.map((leader, idx) => (
            <Reveal
              key={leader.heading}
              variant={idx % 2 === 0 ? 'slideLeft' : 'slideRight'}
              delay={idx === 0 ? 0.1 : 0.05}
              immediate={idx === 0}
              safe
              as="article"
              className="leader-block"
            >
              <p className="leader-block-title">{leader.heading}</p>

              <div className="leader-message-body">
                <ImageReveal
                  immediate={idx === 0}
                  delay={0.12}
                  className="leader-portrait-wrap"
                >
                  <img
                    src={leader.image}
                    alt={leader.alt}
                    className="leader-portrait-img"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = leader.fallback;
                    }}
                  />
                </ImageReveal>
                <span className="leader-salutation">{leader.salutation}</span>
                {leader.message}
              </div>

              <div className="leader-signoff">
                <div>With warmest regards,</div>
                <div className="leader-signoff-name">{leader.name}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </>
  );
}
