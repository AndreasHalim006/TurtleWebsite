// Central site content. Anything marked TODO(content) is a placeholder.
// Every placeholder is also listed in src/data/placeholders.md.

import mechanicalChassis from '../assets/subdivisions/mechanical_chassis.png';
import powertrain from '../assets/subdivisions/powertrain_1.png';
import driverless from '../assets/subdivisions/driverless_perception.png';


export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Subteams', href: '/subteams' },
  { label: 'Team', href: '/team' },
  { label: 'Cars', href: '/cars' },
  { label: 'Sponsors', href: '/sponsors' },
];

export const joinLink = { label: 'Join Us', href: '/join' };

export const contact = {
  email: 'info@aristurtle.gr',
  leaderRole: 'Team Leader',
  leaderName: 'Georgios Stefanidis',
  leaderEmail: 'stefanidisgeo@aristurtle.gr',
  phone: '(+30) 6937690641',
  phoneHref: 'tel:+306937690641',
  locationLabel: 'Aristotle University of Thessaloniki, Greece',
  mapsUrl: 'https://maps.app.goo.gl/CYiixXibbpKCABsm9',
  address: ['Aristotle University of Thessaloniki', 'Faculty of Engineering', 'Thessaloniki 541 24', 'Greece'],
  // TODO(content): legal entity / VAT number, if the team wants it shown in the footer.
  legal: 'Org. no: 000 000 000',
};

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/arist.u.r.t.le/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/aristotle.university.racing.team.electric/' },
  { label: 'Facebook', href: 'https://www.facebook.com/aristurtle' },
];


export const hero = {
  // TODO(content): final tagline.
  title: 'Built by students. Driven by engineering.',
  subtitle: 'Accelerating the next generation of engineers through electric and driverless Formula Student race cars.',
};

export const worldClass = {
  title: 'world-class team',
  // Historical rosters: specs/HISTORICAL-MEMBER-COUNT.md. Recount when new members are added.
  body:
    'Aristurtle is the electric and driverless Formula Student team of the Aristotle University of Thessaloniki. Since 2013, more than 200 students have been part of Aristurtle.',
};

// Podiums transcribed from the FSG team results table (tid/738).
export const achievementsSource = 'https://www.formulastudent.de/teams/fse/details/tid/738';
export const achievements = [
  { place: '2nd Place', date: '2025-08', discipline: 'Engineering Design', competition: 'Formula Student Greece' },
  { place: '2nd Place', date: '2025-08', discipline: 'Autocross', competition: 'Formula Student Greece' },
  { place: '3rd Place', date: '2024-07', discipline: 'Business Plan Presentation', competition: 'Formula Student Switzerland' },
  { place: '3rd Place', date: '2024-07', discipline: 'Skidpad', competition: 'Formula Student Switzerland' },
  { place: '3rd Place', date: '2022-07', discipline: 'Endurance', competition: 'Formula Student Austria' },
  { place: '1st Place', date: '2021-07', discipline: 'Business Plan Presentation', competition: 'Formula Student Austria' },
  { place: '3rd Place', date: '2019-07', discipline: 'Overall Electric Class', competition: 'Formula SAE Italy' },
  { place: '1st Place', date: '2019-07', discipline: 'Business Plan Presentation', competition: 'Formula SAE Italy' },
  { place: '3rd Place', date: '2019-07', discipline: 'Cost & Manufacturing', competition: 'Formula SAE Italy' },
  { place: '3rd Place', date: '2019-07', discipline: 'Endurance', competition: 'Formula SAE Italy' },
  { place: '2nd Place', date: '2019-07', discipline: 'Efficiency', competition: 'Formula SAE Italy' },
  { place: '1st Place', date: '2018-07', discipline: 'Business Plan Presentation', competition: 'Formula SAE Italy' },
  { place: '3rd Place', date: '2017-07', discipline: 'Business Plan Presentation', competition: 'Formula SAE Italy' },
].sort((a, b) => b.date.localeCompare(a.date));

export const departments = [
  {
    id: 'mechanical',
    name: 'Mechanical',
    blurb: 'Simulation-driven design of the chassis, aerodynamics and suspension that give the car its grip.',
    topics: [{ name: 'Chassis & Composites', id: 'mechanical' }, { name: 'Suspension', id: 'suspension' }, { name: 'Aerodynamics', id: 'aerodynamics' }, { name: 'Drivetrain', id: 'drivetrain' }],
    image: mechanicalChassis,
  },
  {
    id: 'electrical',
    name: 'Electrical',
    blurb: 'In-house high-voltage powertrain and embedded electronics, engineered for efficiency on track.',
    topics: [{ name: 'Powertrain - High Voltage', id: 'powertrain' }, { name: 'Electronics & Embedded', id: 'electronics' }],
    image: powertrain,
  },
  {
    id: 'software',
    name: 'Software',
    blurb: 'Control, data and autonomy: from torque vectoring to the full driverless stack.',
    topics: [{ name: 'Vehicle Dynamics & Controls', id: 'vehicle-dynamics' }, { name: 'Driverless', id: 'driverless' }, { name: 'IT', id: 'it-software' }],
    image: driverless,
  },
];

export const subdivisions = [
  {
    "id": "mechanical",
    "name": "Chassis & Composites",
    "description": "Design and manufacture the chassis and composite structures, balancing stiffness, mass, driver safety and accessibility.",
    "domains": [
      "Aluminum Monocoque",
      "CAD & FEA",
      "Composite Manufacturing",
      "Driver Ergonomics"
    ]
  },
  {
    "id": "suspension",
    "name": "Suspension",
    "description": "Develop suspension, steering and braking systems that give the car precise response and dependable mechanical grip.",
    "domains": [
      "Suspension Kinematics",
      "Steering & Brakes",
      "Uprights & Wheel Hubs",
      "Track Setup"
    ]
  },
  {
    "id": "aerodynamics",
    "name": "Aerodynamics",
    "description": "Shape and validate the aerodynamic package to generate downforce and provide sufficient cooling.",
    "domains": [
      "CFD Analysis",
      "Front & Rear Wings",
      "Floor Development",
      "Track Validation"
    ]
  },
  {
    "id": "drivetrain",
    "name": "Drivetrain",
    "description": "Design and validate the mechanical components of our custom motors and in-wheel planetary transmission.",
    "domains": [
      "Motor Mechanical Design",
      "Planetary Gearboxes",
      "Structural FEA",
      "Manufacturing & Test Rigs"
    ]
  },
  {
    "id": "powertrain",
    "name": "Powertrain - High Voltage",
    "description": "Develop the accumulator, inverters, electric motors and high-voltage systems that power the car.",
    "domains": [
      "Accumulator Design",
      "Electric Motors & Control",
      "High-voltage Wiring",
      "Thermal Management"
    ]
  },
  {
    "id": "vehicle-dynamics",
    "name": "Vehicle Dynamics & Controls",
    "description": "Model vehicle behavior and develop control algorithms that turn engineering targets into performance on track.",
    "domains": [
      "Lap-time Simulation",
      "Vehicle & Tire Models",
      "Torque Vectoring",
      "Traction Control"
    ]
  },
  {
    "id": "electronics",
    "name": "Electronics & Embedded",
    "description": "Build the low-voltage circuits, embedded software and wiring that connect the car and its driver.",
    "domains": [
      "PCB Design",
      "Embedded Software",
      "CAN & Communications",
      "Wiring Harness & Telemetry"
    ]
  },
  {
    "id": "driverless",
    "name": "Driverless",
    "description": "Develop the perception, localization, planning and control systems that let the car race autonomously.",
    "domains": [
      "Perception",
      "State Estimation & SLAM",
      "Path Planning & Control",
      "Simulation"
    ]
  },
  {
    "id": "it-software",
    "name": "IT",
    "description": "Maintain the digital infrastructure, applications and data systems that support the entire team.",
    "domains": [
      "Servers & Cloud",
      "Custom Web Applications",
      "Data Engineering",
      "Automation & Website"
    ]
  },
  {
    "id": "operations",
    "name": "Operations",
    "description": "Secure resources and connect the team with partners and the public through business, media and design.",
    "domains": [
      "Economic Resources",
      "Business Plan",
      "Film & Photography",
      "Graphic Design",
      "Social Media"
    ]
  }
];

export const joinForm =
  'https://docs.google.com/forms/d/e/1FAIpQLSdJkxdR0KYUsm0qqWfzx2Sv87FcDKtLA15mhI01N2IBBxRY5w/viewform?usp=sharing&ouid=103565197720049109907';

export const joinBenefits = [
  { title: 'Real-world engineering', desc: 'Apply your theoretical knowledge to build an actual electric and autonomous race car from scratch.' },
  { title: 'Professional network', desc: 'Connect with industry leaders, top-tier engineering companies, and passionate alumni around the globe.' },
  { title: 'Hands-on experience', desc: 'Work with cutting-edge tools, advanced materials, and modern software stacks before you even graduate.' },
];

export const aboutValues = [
  { letter: 'A', title: 'utonomous', text: 'We have created the first Autonomous / Driverless Electric race car in the Balkan region.' },
  { letter: 'R', title: 'esearch', text: 'Aristurtle fosters research on cutting-edge technologies and empowers young engineers to innovate.' },
  { letter: 'I', title: 'nitiative', text: 'Back in 2013, we built the first electric race car in Northern Greece, driven solely by the will of its members.' },
  { letter: 'S', title: 'ustainability', text: 'Raising public awareness for Electric and Autonomous mobility is our main focus.' },
  { letter: 'T', title: 'rack record', text: 'Our team has had an unparalleled course in the Formula Student competitions it has participated in.' },
  { letter: 'U', title: 'nity', text: 'We believe in long-lasting relationships. By supporting our work, you become part of our growing family.' },
  { letter: 'R', title: 'eturn', text: 'Our sponsorship program offers strategic promotion solutions by creating unique, stimulating content.' },
  { letter: 'T', title: 'alent', text: "Our members are exceptionally skilled individuals and we strive to contribute to everyone's personal development." },
  { letter: 'L', title: 'earning', text: 'We give engineering students hands-on practical experience by bridging the gap between theory and practice.' },
  { letter: 'E', title: 'xcellence', text: 'The Greek Electric Vehicle Formula Student team with the most participations and distinctions in international FSAE competitions.' },
];

