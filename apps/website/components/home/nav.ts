/* One navigation source for the header, the mobile menu and the footer, so they can never disagree. */
export type NavItem = { href: string; label: string; line?: string; icon?: string; key?: 'green' | 'orange' | 'blue' | 'copper' };

export const SOLUTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Ready solutions',
    items: [
      { href: '#explore', label: 'IIoT Bridge', line: 'Reads the machines you already run, old or new.', icon: 'router', key: 'green' },
      { href: '#explore', label: 'Vehicle tracking', line: 'Where every vehicle is and how its engine is doing.', icon: 'truck', key: 'orange' },
      { href: '#cortex', label: 'Cortex platform', line: 'Every device, alert and report in one place.', icon: 'dashboard', key: 'blue' },
    ],
  },
  {
    title: 'Engineering services',
    items: [
      { href: '#engineering', label: 'Hardware design', line: 'Circuits and boards designed around your product.', icon: 'cpu', key: 'copper' },
      { href: '#engineering', label: 'Firmware', line: 'Embedded software that keeps running in the field.', icon: 'code', key: 'copper' },
      { href: '#engineering', label: 'Cloud and apps', line: 'Dashboards, alerts and mobile apps for your data.', icon: 'cloud', key: 'copper' },
      { href: '#engineering', label: 'Prototyping and assembly', line: 'From first board to finished device, in India.', icon: 'tools', key: 'copper' },
    ],
  },
];

export const INDUSTRIES: NavItem[] = [
  { href: '#industries', label: 'Logistics', line: 'Fleets, depots and routes.' },
  { href: '#industries', label: 'Manufacturing', line: 'Machines, lines and plants.' },
  { href: '#industries', label: 'Utilities', line: 'Pumps, meters and substations.' },
  { href: '#industries', label: 'Smart cities', line: 'Infrastructure across a city.' },
];

export const COMPANY: NavItem[] = [
  { href: '#about', label: 'About us', line: 'An engineering team in Delhi.' },
  { href: '#careers', label: 'Careers', line: 'Roles, on LinkedIn.' },
  { href: '#gem', label: 'GeM profile', line: 'Buy through Government e-Marketplace.' },
  { href: '#contact', label: 'Contact', line: 'Phone, email and address.' },
];

export const TOP: { label: string; href?: string; menu?: 'solutions' | 'industries' | 'company' }[] = [
  { label: 'Solutions', menu: 'solutions' },
  { label: 'Industries', menu: 'industries' },
  { label: 'Cortex', href: '#cortex' },
  { label: 'Customers', href: '#customers' },
  { label: 'Resources', href: '#resources' },
  { label: 'Company', menu: 'company' },
];

export const CONTACT = { phone: '+91 98701 83306', tel: '+919870183306', email: 'hi@aid-iot.com' };
