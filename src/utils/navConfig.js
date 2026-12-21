export const admissionItems = [
  { label: 'Admission Procedure', path: '/admission-procedure' },
  { label: 'Online Admission Enquiry', path: '/online-admission-enquiry' },
  { label: 'EuroKids', path: '/euro-kids' },
  { label: 'Pre-Primary', path: '/pre-primary' },
];

export const educationalInfoItems = [
  { label: 'Academic Planner', path: '/academic-calendar' },
  { label: 'Info Corner', path: '/info-corner' },
  { label: 'School Timings', path: '/school-timing' },
  { label: 'Examination Module', path: '/examination-module' },
  { label: 'Online Fees Pay', path: '/online-fees' },
  { label: 'Academic Awards', path: '/academic-awards' },
  { label: 'Competition Info', path: '/competition-info' },
];

export function getDropdownPath(label) {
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
    case 'Euro-Kids Pre-Primary':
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
    case 'News Corner':
      return '/news-corner';
    case 'Gallery':
      return '/photo-gallery';
    case 'Co-curricular Programmes':
      return '/annual-events';
    default:
      return null;
  }
}

export function getTopLevelPath(label) {
  switch (label) {
    case 'HOME':
      return '/';
    case 'ABOUT US':
      return '/about-ehs';
    case 'ADMISSIONS':
      return '/admission-procedure';
    case 'EDUCATIONAL INFO':
      return '/academic-calendar';
    case 'EVENTS':
      return '/annual-events';
    default:
      return null;
  }
}

export function resolveSubItems(item, includeCbseCornerFallback = false) {
  if (item.label === 'ADMISSIONS') {
    return admissionItems;
  }
  if (item.label === 'EDUCATIONAL INFO') {
    return educationalInfoItems;
  }
  if (!item.dropdown) return [];

  const list = item.dropdown.map((sub) => ({
    label: sub,
    path: getDropdownPath(sub),
    href: item.href,
  }));

  if (
    includeCbseCornerFallback &&
    item.label === 'ABOUT US' &&
    !item.dropdown.some((d) => ['CBSE Information', 'CBSE Student Corner'].includes(d))
  ) {
    list.push({
      label: 'CBSE Student Corner',
      path: '/cbse-student-corner',
      href: item.href,
    });
  }

  return list;
}

export function getActiveMenuLabel(pathname, explicitActiveMenu) {
  if (explicitActiveMenu) return explicitActiveMenu;
  if (pathname === '/') return 'HOME';
  if (
    ['/about-ehs', '/leadership-messages', '/infrastructure', '/cbse-student-corner'].includes(
      pathname
    )
  ) {
    return 'ABOUT US';
  }
  if (
    ['/admission-procedure', '/online-admission-enquiry', '/euro-kids', '/pre-primary'].includes(
      pathname
    )
  ) {
    return 'ADMISSIONS';
  }
  if (
    [
      '/academic-calendar',
      '/info-corner',
      '/school-timing',
      '/examination-module',
      '/online-fees',
      '/academic-awards',
      '/competition-info',
    ].includes(pathname)
  ) {
    return 'EDUCATIONAL INFO';
  }
  if (['/news-corner', '/photo-gallery', '/annual-events'].includes(pathname)) {
    return 'EVENTS';
  }
  return '';
}
