import { Link } from 'react-router-dom';
import { navLinks } from '../data/siteData';
import './InnerNavbar.css';

export default function InnerNavbar({ onOpenEnquiry }) {
  const getDropdownPath = (label) => {
    switch (label) {
      case 'About Us':
        return '/about-ehs';
      case 'Messages':
        return '/leadership-messages';
      case 'Infrastructure':
        return '/infrastructure';
      case 'CBSE Information':
      case 'CBSE Student Corner':
        return '/cbse-student-corner';
      case 'Admission Procedure':
        return '/admission-procedure';
      case 'Euro Kids':
      case 'Euro-Kids':
      case 'EuroKids':
        return '/euro-kids';
      case 'Pre-Primary':
      case 'Pre-Primary School':
        return '/pre-primary';
      case 'Online Admission Enquiry':
        return '/online-admission-enquiry';
      case 'Academic Planner':
      case 'Academic Calendar':
        return '/academic-calendar';
      case 'Info Corner':
        return '/info-corner';
      case 'School Timings':
      case 'School Timing':
        return '/school-timing';
      case 'Examination Module':
        return '/examination-module';
      case 'Online Fees Pay':
      case 'Online Fees Payment':
        return '/online-fees';
      case 'Academic Awards':
        return '/academic-awards';
      case 'Competition Info':
        return '/competition-info';
      default:
        return null;
    }
  };

  const admissionItems = [
    { label: 'Admission Procedure', path: '/admission-procedure' },
    { label: 'Online Admission Enquiry', path: '/online-admission-enquiry' },
    { label: 'EuroKids', path: '/euro-kids' },
    { label: 'Pre-Primary', path: '/pre-primary' },
  ];

  const educationalInfoItems = [
    { label: 'Academic Planner', path: '/academic-calendar' },
    { label: 'Info Corner', path: '/info-corner' },
    { label: 'School Timings', path: '/school-timing' },
    { label: 'Examination Module', path: '/examination-module' },
    { label: 'Online Fees Pay', path: '/online-fees' },
    { label: 'Academic Awards', path: '/academic-awards' },
    { label: 'Competition Info', path: '/competition-info' },
  ];

  return (
    <header className="inner-navbar-header">
      <div className="inner-navbar-container">
        <Link to="/" className="inner-logo-lockup">
          <div className="inner-logo-emblem">E</div>
          <div className="inner-logo-text">
            <span className="inner-logo-title">Emerald Heights</span>
            <span className="inner-logo-subtitle">School, Akola</span>
          </div>
        </Link>

        <nav className="inner-main-nav">
          {navLinks.map((item) => (
            <div key={item.label} className="inner-nav-item">
              {item.label === 'HOME' ? (
                <Link to="/">{item.label}</Link>
              ) : item.label === 'ABOUT US' ? (
                <Link to="/about-ehs">{item.label}</Link>
              ) : item.label === 'ADMISSIONS' ? (
                <Link to="/admission-procedure">{item.label}</Link>
              ) : item.label === 'EDUCATIONAL INFO' ? (
                <Link to="/academic-calendar">{item.label}</Link>
              ) : (
                <a href={item.href}>{item.label}</a>
              )}

              {item.label === 'ADMISSIONS' ? (
                <div className="inner-dropdown-menu">
                  {admissionItems.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.path}
                      style={{ display: 'block', width: '100%' }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ) : item.label === 'EDUCATIONAL INFO' ? (
                <div className="inner-dropdown-menu">
                  {educationalInfoItems.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.path}
                      style={{ display: 'block', width: '100%' }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ) : (
                item.dropdown && (
                  <div className="inner-dropdown-menu">
                    {item.dropdown.map((sub) => {
                      const path = getDropdownPath(sub);
                      if (path) {
                        return (
                          <Link
                            key={sub}
                            to={path}
                            style={{ display: 'block', width: '100%' }}
                          >
                            {sub}
                          </Link>
                        );
                      }
                      return (
                        <a
                          key={sub}
                          href={item.href}
                          style={{ display: 'block', width: '100%' }}
                          onClick={(e) => {
                            if (sub === 'Online Admission Enquiry' && onOpenEnquiry) {
                              e.preventDefault();
                              onOpenEnquiry();
                            }
                          }}
                        >
                          {sub}
                        </a>
                      );
                    })}
                    {item.label === 'ABOUT US' &&
                      !item.dropdown.some((d) =>
                        ['CBSE Information', 'CBSE Student Corner'].includes(d)
                      ) && (
                        <Link
                          to="/cbse-student-corner"
                          style={{ display: 'block', width: '100%' }}
                        >
                          CBSE Student Corner
                        </Link>
                      )}
                  </div>
                )
              )}
            </div>
          ))}
        </nav>

        <Link to="/online-admission-enquiry" className="inner-cta-btn">
          Apply Now
        </Link>
      </div>
    </header>
  );
}