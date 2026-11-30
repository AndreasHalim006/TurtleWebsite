// English adaptation of specs/sources/Meet the subteams 2026.pdf.
// Page references: specs/SUBTEAM-CONTENT-SOURCES.md.
interface DetailSection {
  title: string;
  text: string;
  activities?: string[];
}

interface SubteamDetail {
  introduction: string;
  sections: DetailSection[];
}

export const subteamDetails: Record<string, SubteamDetail> = {
  "mechanical": {
    "introduction": "Design and manufacture the structures that support the driver and connect the car’s systems, balancing stiffness, mass, accessibility and safety.",
    "sections": [
      {
        "title": "Chassis design & structural analysis",
        "text": "Develop the aluminum monocoque and plan mass distribution around the car’s dynamic behavior.",
        "activities": [
          "Use CAD and finite element analysis to verify the stiffness of aluminum and carbon-fiber components while minimizing weight.",
          "Shape and weld the aluminum chassis.",
          "Design the seat and driving position for comfort, accessibility and driver safety."
        ]
      },
      {
        "title": "Composite materials & manufacturing",
        "text": "Research composite materials and manufacture carbon-fiber components for the aerodynamic package and electric motors.",
        "activities": [
          "Investigate materials through research and experiments.",
          "Develop the manufacturing processes that turn component designs into parts for the car."
        ]
      }
    ]
  },
  "suspension": {
    "introduction": "Turn tire contact and driver inputs into precise handling through suspension, steering and braking systems developed for the car.",
    "sections": [
      {
        "title": "Suspension, steering & brakes",
        "text": "Use kinematic analysis to define suspension geometry, study steering response, and design and calculate the braking system.",
        "activities": [
          "Verify components through CAE simulations.",
          "Use topology optimization on uprights and wheel hubs to reduce unsprung mass.",
          "Set up and tune the suspension during track testing."
        ]
      }
    ]
  },
  "aerodynamics": {
    "introduction": "Shape the airflow around the single-seater to generate downforce and provide sufficient cooling for its systems.",
    "sections": [
      {
        "title": "Aerodynamic development & validation",
        "text": "Develop and optimize the front wing, rear wing and floor as a complete aerodynamic package.",
        "activities": [
          "Use computational fluid dynamics (CFD) to study airflow and refine the design.",
          "Validate simulation results through practical experiments on track."
        ]
      }
    ]
  },
  "drivetrain": {
    "introduction": "Develop the mechanical components that turn motor output into motion, from custom motor structures to in-wheel planetary gearboxes.",
    "sections": [
      {
        "title": "Mechanical design & transmission",
        "text": "Design the mechanical parts of the prototype motors and the team’s custom in-wheel planetary transmission.",
        "activities": [
          "Use finite element analysis to balance low weight with structural integrity.",
          "Plan machining methods and manufacture components.",
          "Validate the transmission using dedicated experimental test rigs."
        ]
      }
    ]
  },
  powertrain: {
    introduction: 'Develop the high-voltage electrical systems that move the car: the energy accumulator, inverters, and electric motors.',
    sections: [
      {
        title: 'Energy storage',
        text: 'Model the electrical and thermal behaviour of the accumulator and develop its mechanical and electrical construction.',
        activities: [
          'Design and construct accumulator segments and battery connections.',
          'Plan high-voltage wiring and the powertrain cooling system.',
        ],
      },
      {
        title: 'Motors & control',
        text: 'Design and construct electric motors, simulate their control systems, and model the complete powertrain.',
        activities: [
          'Integrate systems within Formula Student regulations.',
          'Balance low mass with effective overall vehicle performance.',
        ],
      },
    ],
  },
  electronics: {
    introduction: 'Build the low-voltage systems that connect the car’s subsystems, combining circuit design, embedded software, and electrical construction.',
    sections: [
      {
        title: 'Electronics & embedded software',
        text: 'Design, simulate, and manufacture printed circuit boards, then program the microcontrollers that operate them.',
        activities: [
          'Integrate communications using CAN, MQTT, UART, and SPI.',
          'Manage sensors and actuators across the vehicle.',
        ],
      },
      {
        title: 'Vehicle integration',
        text: 'Bring the electrical system into the car through wiring, interfaces, and mechanical integration.',
        activities: [
          'Design and construct the wiring harness.',
          'Develop driver displays, indicators, controls, and telemetry interfaces.',
          'Use 3D CAD to design printed prototype parts for installation.',
        ],
      },
    ],
  },
  'it-software': {
    introduction: 'Develop the digital infrastructure and applications that support the team’s work and turn vehicle data into useful engineering information.',
    sections: [
      {
        title: 'Infrastructure & applications',
        text: 'Design and maintain the server and cloud environment, alongside custom applications for the team.',
        activities: [
          'Develop real-time telemetry processing and visualisation, Team Radio, and Online Inventory.',
          'Develop and technically manage the official website.',
        ],
      },
      {
        title: 'Data & automation',
        text: 'Build reliable databases for secure storage and fast processing of vehicle and team information.',
        activities: [
          'Provide data pipelines that support analyses throughout the team.',
          'Create automation and AI agent workflows to simplify data processing and complex procedures.',
        ],
      },
    ],
  },
  'vehicle-dynamics': {
    introduction: 'Study the single-seater’s dynamic behaviour and define design targets that connect the work of the entire engineering team.',
    sections: [
      {
        title: 'Track analysis & simulation',
        text: 'Understand the physical forces acting on the car and develop the team’s custom lap-time simulator, combining mathematical analysis with real track data.',
      },
      {
        title: 'Vehicle modelling',
        text: 'Build mathematical models of tyres, suspension, and aerodynamics to inform the setup of the single-seater.',
      },
      {
        title: 'Vehicle control',
        text: 'Design and integrate torque vectoring and traction control to improve vehicle handling and use the available power effectively.',
      },
    ],
  },
  driverless: {
    introduction: 'Combine software, sensors, and machine learning to enable the car to recognise the course and drive it autonomously.',
    sections: [
      {
        title: 'Perception',
        text: 'Detect the cones that define the track and estimate their positions using cameras, LiDAR, neural networks, and mathematical algorithms.',
      },
      {
        title: 'State estimation & SLAM',
        text: 'Estimate the vehicle’s position, speed, and orientation by combining GPS, IMU, and wheel-sensor data with models that account for noise and uncertainty.',
      },
      {
        title: 'Path planning & control',
        text: 'Calculate a trajectory through the course and develop controllers that continuously adjust speed and steering to follow it.',
      },
      {
        title: 'Simulation',
        text: 'Represent the track, car, and sensors in a virtual environment to develop and evaluate perception, localisation, planning, and control before track testing.',
      },
    ],
  },
  operations: {
    introduction: 'Connect the engineering work with partners and the public, securing resources and managing the team’s business and communications activities.',
    sections: [
      { title: 'Economic resources', text: 'Find financial and material sponsorships and maintain business relationships with the team’s partners.' },
      { title: 'Business plan', text: 'Research markets and develop the business model and pitch presented in Formula Student competitions.' },
      { title: 'Film & photography', text: 'Capture and edit audiovisual coverage of the team, from everyday workshop life to competition events.' },
      { title: 'Graphic design', text: 'Develop the visual identity, promotional material and appearance of the race car, including its livery.' },
      { title: 'Social media', text: 'Manage the team’s digital presence, content strategy and daily interaction with its audience.' },
    ],
  },
};
