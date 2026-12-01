// Direct English translation of specs/sources/Meet the subteams 2026.pdf.
// Preserve source paragraphs and bullet items; page references are documented in
// specs/SUBTEAM-CONTENT-SOURCES.md. Subteam names/order follow the user's list.
interface DetailSection {
  title?: string;
  paragraphs?: string[];
  activities?: string[];
}

interface SubteamDetail {
  paragraphs?: string[];
  sections: DetailSection[];
  conclusion?: string;
}

export const subteamDetails: Record<string, SubteamDetail> = {
  "mechanical": {
    "sections": [
      {
        "activities": [
          "Strategic mass distribution for optimal dynamic behavior while driving.",
          "Structural design (CAD) of the aluminum monocoque chassis.",
          "FEA analyses to verify the stiffness of aluminum and carbon-fiber components, with minimum weight as the guiding criterion.",
          "Shaping and welding of the aluminum chassis, as well as production of carbon components for the aerodynamic devices and electric motors.",
          "Research and experiments on composite materials.",
          "Design of the seat and driving position with driver comfort, accessibility and safety in mind."
        ]
      }
    ]
  },
  "suspension": {
    "sections": [
      {
        "activities": [
          "Kinematic analyses to determine the suspension layout.",
          "Study of maximum steering precision and immediate steering response.",
          "Technical design and calculation of the brakes.",
          "Component verification through simulations (CAE).",
          "Topology optimization of uprights and wheel hubs to reduce unsprung mass.",
          "Suspension setup and adjustment during testing."
        ]
      }
    ]
  },
  "aerodynamics": {
    "sections": [
      {
        "activities": [
          "Maximization of downforce (grip) and adequate cooling of the single-seater.",
          "Development and optimization of the aerodynamic package (front/rear wing, floor).",
          "Computational fluid dynamics (CFD) analyses to study airflow.",
          "Practical validation of digital data through experiments on track."
        ]
      }
    ]
  },
  "drivetrain": {
    "sections": [
      {
        "activities": [
          "Mechanical design of the prototype motors.",
          "Design of custom-built in-wheel planetary systems.",
          "Use of FEA for low weight and high structural integrity.",
          "Management of machining methods and component production.",
          "Experimental validation of the transmission using dedicated test rigs."
        ]
      }
    ]
  },
  "powertrain": {
    "paragraphs": [
      "The Powertrain subteam is responsible for the high-voltage systems, specifically the vehicle’s electrical drive systems. These systems generally include the Energy Accumulator, Inverters and Electric Motors. Some of the subteam’s activities include:"
    ],
    "sections": [
      {
        "activities": [
          "Analysis and modeling of the electrical and thermal behavior of the Accumulator.",
          "Electrical and mechanical design and construction of the Accumulator sections and battery connections.",
          "Electrical and mechanical design and construction of the Electric Motors.",
          "Simulation and implementation of motor control systems.",
          "Modeling and simulation of the Powertrain system.",
          "Wiring of the high-voltage system.",
          "Study and design of the Powertrain cooling system."
        ]
      }
    ],
    "conclusion": "The role of the Powertrain system in an electric car is crucial to its performance. Team members must address challenges by developing innovative and effective solutions for the design, integration and construction of systems that comply with the strict Formula Student regulations, always aiming to minimize weight and optimize the car as a whole."
  },
  "vehicle-dynamics": {
    "paragraphs": [
      "The Vehicle Dynamics & Controls subteam is responsible for studying the single-seater’s dynamic behavior and defining the design targets for the entire team. Through advanced simulations and custom control algorithms, the team optimizes track performance, ensuring ultimate vehicle handling."
    ],
    "sections": [
      {
        "title": "Master the Track",
        "paragraphs": [
          "Analyze the single-seater’s dynamic behavior on track and unlock its maximum performance by understanding the physical forces acting on it."
        ]
      },
      {
        "title": "Bridge the Gap",
        "paragraphs": [
          "Develop the team’s custom Lap Time Simulator, combining advanced mathematical analyses with real track data to predict vehicle behavior."
        ]
      },
      {
        "title": "The Math Behind the Speed",
        "paragraphs": [
          "Create complex mathematical models for the tires, suspension and aerodynamics, laying the foundations for the single-seater’s ideal setup."
        ]
      },
      {
        "title": "Harness the Power",
        "paragraphs": [
          "Design and integrate advanced control systems, such as Torque Vectoring and Traction Control, defining the ultimate driving experience and precise handling of the car."
        ]
      }
    ]
  },
  "electronics": {
    "paragraphs": [
      "The Low Voltage subteam is responsible for all low-voltage systems, which play a crucial role in the single-seater’s functionality, safety and performance. The team develops, designs and implements the systems that manage communication, control and interaction between all critical subsystems of the car, combining schematic and PCB design, embedded software development, and electrical construction and maintenance to ensure smooth and efficient operation of the vehicle’s overall electrical system.",
      "Some of the subteam’s main activities include:"
    ],
    "sections": [
      {
        "activities": [
          "Design, simulation and construction of printed circuit boards (PCBs).",
          "Microcontroller programming.",
          "Integration and management of communication between submodules through protocols such as CAN, MQTT, UART and SPI.",
          "Design, construction and integration of the single-seater’s wiring harness.",
          "Management of sensors and actuators.",
          "Development of driver interface and telemetry systems (displays, indicators, controls).",
          "Design of prototype 3D-printed components for integration into the single-seater, using 3D CAD."
        ]
      }
    ]
  },
  "driverless": {
    "paragraphs": [
      "The Autonomous System subteam is responsible for converting our vehicle into a fully autonomous one through software development, sensor installation and machine learning algorithms. Our goal is an autonomous racing vehicle, equipped with a powerful computing unit and advanced sensors, that can complete the competition courses at the highest possible speed."
    ],
    "sections": [
      {
        "title": "Perception",
        "paragraphs": [
          "Perception is the “eyes” of the autonomous system. Its role is to recognize the cones that define the track and accurately calculate their distance from the single-seater. The surroundings are represented through sensors (monocular/stereo cameras, LiDAR), while neural networks and mathematical algorithms enable cone detection and position estimation. Working on perception involves coding, training neural networks and applying algorithms."
        ]
      },
      {
        "title": "State Estimation & SLAM",
        "paragraphs": [
          "In autonomous driving, state estimation refers to the process of continuously determining the vehicle’s current position, speed and orientation. This is achieved by fusing data from sensors such as GPS, IMU and wheel sensors, together with mathematical models that describe the car’s dynamics, through algorithms that account for the system’s noise and uncertainty.",
          "In Formula Student Driverless, accurate state estimation is critical for every type of movement, from straight-line acceleration to demanding corners, and includes:"
        ],
        "activities": [
          "A combination of software and sensors.",
          "Control and optimization techniques.",
          "The use of stochastic concepts and vehicle dynamics."
        ]
      },
      {
        "title": "Path Planning & Control",
        "paragraphs": [
          "One of the most critical elements in autonomous driving is determining the optimal course that the vehicle must follow within the track. This is achieved through path planning, by implementing algorithms that aim to plot a path for the single-seater to follow.",
          "Equally important is control, which ensures that the single-seater closely follows the calculated route. Here, various controllers are implemented to continuously adjust speed and steering, achieving stability, precision and rapid adaptation to the track’s changing conditions."
        ]
      },
      {
        "title": "Simulation",
        "paragraphs": [
          "Developing a simulation system for the needs of a Formula Student Driverless team involves creating a digital environment that realistically represents the track, the single-seater and its sensors, with the aim of testing and optimizing autonomous driving algorithms.",
          "Through the simulator, the autonomous system receives information from virtual sensors, processes it and returns control commands for the vehicle’s steering and acceleration.",
          "In this way, the team can develop, test and optimize the perception, localization, trajectory planning and control subsystems in a controlled and realistic simulated environment."
        ]
      }
    ]
  },
  "it-software": {
    "paragraphs": [
      "The IT subteam is the architect of Aristurtle’s digital ecosystem. Our mission is to integrate cutting-edge technologies that optimize workflows across the entire team and turn the single-seater’s enormous volume of data into a competitive advantage.",
      "Some of the subteam’s main activities include:"
    ],
    "sections": [
      {
        "activities": [
          "Design and maintenance of the team’s central server infrastructure and cloud ecosystem.",
          "Implementation of custom web applications, such as the Telemetry system (real-time processing and visualization of the single-seater’s data), Team Radio, Online Inventory and others.",
          "Data Engineering for secure storage and extremely fast processing of enormous volumes of information, creating reliable databases that feed analyses across the entire team.",
          "Creation of automation and AI agent flows for intelligent data processing and simplification of complex procedures, acting as the team’s digital assistants.",
          "Development and technical management of the official website, ensuring the team’s digital presence."
        ]
      }
    ],
    "conclusion": "Through the continuous development of our digital infrastructure, IT ensures that the team remains at the forefront of technology, enabling engineers to make immediate and accurate data-driven decisions."
  },
  "operations": {
    "paragraphs": [
      "The Operations subteam is Aristurtle’s business and communications core. Connecting the engineering work with the market, it is responsible for securing resources, promoting our public image and managing non-technical processes.",
      "The department is divided into five areas:"
    ],
    "sections": [
      {
        "title": "Economic Resources",
        "paragraphs": [
          "Finding sponsorships (financial and material) and maintaining B2B relationships with partners."
        ]
      },
      {
        "title": "Business Plan",
        "paragraphs": [
          "Market research and development of the business model (pitch) for the competitions."
        ]
      },
      {
        "title": "Film & Photography",
        "paragraphs": [
          "Full audiovisual coverage (shooting and editing) of the team’s activities, from everyday life in the workshop to the races."
        ]
      },
      {
        "title": "Graphic Design",
        "paragraphs": [
          "Design of the visual identity, production of promotional material and oversight of the single-seater’s appearance (livery)."
        ]
      },
      {
        "title": "Social Media",
        "paragraphs": [
          "Management of our digital presence, content strategy and daily interaction with the public on social networks."
        ]
      }
    ]
  }
};
