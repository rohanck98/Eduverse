import type { Subject, Topic } from '@/lib/types';

// Correct, publicly embeddable model URLs from Spline
const SKELETON_MODEL = 'https://my.spline.design/skeletalsystem-92931a61b4522c60a92de8621fe2c676/';
const SOLAR_SYSTEM_MODEL = 'https://my.spline.design/solarsystem-275d4482029a103c8b939f5055b372f6/';
const MOLECULE_MODEL = 'https://my.spline.design/molecule-c2c77174625887b409743c3c7e35b349/';
const PYRAMID_MODEL = 'https://my.spline.design/pyramids-a6493b8277255294576356245f782d02/';
const CELL_MODEL = 'https://my.spline.design/cell-5d87163c48010d655b38031c6a254c4f/';
const SHAPES_MODEL = 'https://my.spline.design/3dshapes-61788755c3c072e2764c92955f0b5030/';
// A generic model for topics that don't have a specific one yet.
const GENERIC_MODEL = 'https://my.spline.design/abstractorganicshape-6932454a8562d7c58d0438186b553434/';


export const subjects: Subject[] = [
  {
    id: 'human-anatomy',
    title: 'Human Anatomy',
    description: 'Explore the structures of the human body.',
    imageId: 'subject-anatomy',
    topics: [
      {
        id: 'skeletal-system',
        title: 'Skeletal System',
        description: 'Learn about the framework of bones that supports the body.',
        modelUrl: SKELETON_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
          {
            question: 'How many bones are in the adult human body?',
            options: ['206', '150', '300', '256'],
            correctAnswer: 0,
            explanation: 'The adult human skeleton is composed of 206 bones.',
          },
          {
            question: 'What is the longest bone in the human body?',
            options: ['Humerus', 'Tibia', 'Femur', 'Fibula'],
            correctAnswer: 2,
            explanation: 'The femur, or thigh bone, is the longest and strongest bone in the human body.',
          },
          {
            question: 'Which bone protects the brain?',
            options: ['Rib cage', 'Pelvis', 'Skull', 'Vertebrae'],
            correctAnswer: 2,
            explanation: 'The skull encases and protects the brain from injury.'
          },
          {
            question: 'What are the bones in the spine called?',
            options: ['Phalanges', 'Tarsals', 'Vertebrae', 'Carpals'],
            correctAnswer: 2,
            explanation: 'The spine is made up of a series of bones called vertebrae.'
          },
          {
            question: 'What is the main function of bone marrow?',
            options: ['To produce blood cells', 'To store calcium', 'To make bones lighter', 'To connect muscles'],
            correctAnswer: 0,
            explanation: 'Bone marrow is responsible for producing red blood cells, white blood cells, and platelets.'
          }
        ],
      },
      {
        id: 'muscular-system',
        title: 'Muscular System',
        description: 'Discover the muscles that enable movement.',
        modelUrl: GENERIC_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
            {
                question: "What are the three types of muscle tissue?",
                options: ["Skeletal, Smooth, Cardiac", "Voluntary, Involuntary, Cardiac", "Red, White, Pink", "Long, Short, Flat"],
                correctAnswer: 0,
                explanation: "The three types of muscle tissue are skeletal (voluntary), smooth (involuntary), and cardiac (heart)."
            },
            {
                question: "Which type of muscle is responsible for pumping blood?",
                options: ["Skeletal", "Smooth", "Cardiac", "All of the above"],
                correctAnswer: 2,
                explanation: "Cardiac muscle is found only in the heart and is responsible for pumping blood throughout the body."
            },
            {
                question: "What connects muscles to bones?",
                options: ["Ligaments", "Tendons", "Cartilage", "Joints"],
                correctAnswer: 1,
                explanation: "Tendons are tough, flexible bands of fibrous connective tissue that connect muscles to bones."
            },
            {
                question: "Which of the following is a voluntary muscle?",
                options: ["Heart muscle", "Stomach muscle", "Bicep muscle", "Intestinal muscle"],
                correctAnswer: 2,
                explanation: "Skeletal muscles, like the bicep, are voluntary, meaning you can consciously control them."
            },
            {
                question: "What is the main function of the muscular system?",
                options: ["Movement", "Support", "Blood circulation", "All of the above"],
                correctAnswer: 0,
                explanation: "The primary function of the muscular system is to create movement, but it also contributes to posture, support, and heat generation."
            }
        ],
      },
      {
        id: 'circulatory-system',
        title: 'Circulatory System',
        description: 'Understand how blood circulates through the body.',
        modelUrl: GENERIC_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
            {
                question: "What is the main organ of the circulatory system?",
                options: ["Lungs", "Brain", "Heart", "Liver"],
                correctAnswer: 2,
                explanation: "The heart is the central pump of the circulatory system, responsible for moving blood."
            },
            {
                question: "Which blood vessels carry blood away from the heart?",
                options: ["Veins", "Arteries", "Capillaries", "Ventricles"],
                correctAnswer: 1,
                explanation: "Arteries are the blood vessels that carry oxygenated blood away from the heart to the rest of the body."
            },
            {
                question: "What component of blood carries oxygen?",
                options: ["Plasma", "White blood cells", "Platelets", "Red blood cells (hemoglobin)"],
                correctAnswer: 3,
                explanation: "Red blood cells contain hemoglobin, a protein that binds to and transports oxygen from the lungs."
            },
            {
                question: "Which side of the heart pumps oxygen-rich blood to the body?",
                options: ["Right side", "Left side", "Both sides", "The top part"],
                correctAnswer: 1,
                explanation: "The left side of the heart receives oxygen-rich blood from the lungs and pumps it to the rest of the body."
            },
            {
                question: "What are the smallest blood vessels in the body?",
                options: ["Arterioles", "Venules", "Capillaries", "Aortas"],
                correctAnswer: 2,
                explanation: "Capillaries are the smallest blood vessels where the exchange of oxygen, nutrients, and waste occurs."
            }
        ],
      },
    ],
  },
  {
    id: 'astronomy',
    title: 'Astronomy',
    description: 'Journey through space and explore celestial objects.',
    imageId: 'subject-astronomy',
    topics: [
      {
        id: 'solar-system',
        title: 'Solar System',
        description: 'Explore the planets, moons, and other objects in our solar system.',
        modelUrl: SOLAR_SYSTEM_MODEL,
        ageGroup: 'Beginner',
        quiz: [
          {
            question: 'Which planet is known as the Red Planet?',
            options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
            correctAnswer: 1,
            explanation: 'Mars is often called the "Red Planet" because of its reddish appearance, caused by iron oxide on its surface.',
          },
          {
            question: "What is the largest planet in our solar system?",
            options: ["Earth", "Saturn", "Jupiter", "Neptune"],
            correctAnswer: 2,
            explanation: "Jupiter is the largest planet in our solar system by a significant margin."
          },
          {
            question: "Which planet is closest to the sun?",
            options: ["Mercury", "Venus", "Earth", "Mars"],
            correctAnswer: 0,
            explanation: "Mercury is the innermost planet in our solar system."
          },
          {
            question: "What is the name of the galaxy our solar system is in?",
            options: ["Andromeda", "Triangulum", "Whirlpool", "Milky Way"],
            correctAnswer: 3,
            explanation: "Our solar system is located in the Milky Way galaxy."
          },
          {
            question: "Which celestial body is at the center of our solar system?",
            options: ["The Earth", "The Sun", "A black hole", "Jupiter"],
            correctAnswer: 1,
            explanation: "The Sun, a star, is at the center of our solar system and all planets orbit it."
          }
        ],
      },
      {
        id: 'constellations',
        title: 'Constellations',
        description: 'Learn to identify patterns of stars in the night sky.',
        modelUrl: GENERIC_MODEL,
        ageGroup: 'Beginner',
        quiz: [
            {
                question: "What is a constellation?",
                options: ["A single star", "A group of stars forming a pattern", "A galaxy", "A planet"],
                correctAnswer: 1,
                explanation: "A constellation is a group of stars that forms an imaginary outline or pattern on the celestial sphere."
            },
            {
                question: "Which constellation contains the 'Big Dipper'?",
                options: ["Orion", "Leo", "Ursa Major", "Cassiopeia"],
                correctAnswer: 2,
                explanation: "The Big Dipper is an asterism (a well-known pattern of stars) within the constellation of Ursa Major (The Great Bear)."
            },
            {
                question: "What is the name of the North Star?",
                options: ["Sirius", "Betelgeuse", "Polaris", "Vega"],
                correctAnswer: 2,
                explanation: "Polaris, also known as the North Star, is famous for holding nearly still in our sky while the entire northern sky moves around it."
            },
            {
                question: "How many official constellations are there?",
                options: ["12", "48", "88", "100"],
                correctAnswer: 2,
                explanation: "The International Astronomical Union (IAU) recognizes 88 official constellations."
            },
            {
                question: "Which zodiac constellation represents a lion?",
                options: ["Taurus", "Leo", "Scorpio", "Aries"],
                correctAnswer: 1,
                explanation: "Leo is the Latin word for lion, and this constellation is one of the 12 zodiac constellations."
            }
        ],
      },
    ],
  },
  {
    id: 'chemistry',
    title: 'Chemistry',
    description: 'Investigate the properties and behavior of matter.',
    imageId: 'subject-chemistry',
    topics: [
      {
        id: 'molecular-structure',
        title: 'Molecular Structure',
        description: 'Visualize the arrangement of atoms in molecules.',
        modelUrl: MOLECULE_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
          {
            question: "What molecule is made of two hydrogen atoms and one oxygen atom?",
            options: ["Carbon Dioxide", "Water", "Methane", "Ammonia"],
            correctAnswer: 1,
            explanation: "Water's chemical formula is H₂O, meaning it has two hydrogen (H) atoms and one oxygen (O) atom."
          },
          {
            question: "What is the charge of a proton?",
            options: ["Positive", "Negative", "Neutral", "It varies"],
            correctAnswer: 0,
            explanation: "Protons are subatomic particles with a positive electric charge."
          },
          {
            question: "What is the smallest unit of a chemical element?",
            options: ["Molecule", "Compound", "Atom", "Electron"],
            correctAnswer: 2,
            explanation: "An atom is the smallest unit of matter that retains all of the chemical properties of an element."
          },
          {
            question: "What type of bond is formed when atoms share electrons?",
            options: ["Ionic Bond", "Covalent Bond", "Metallic Bond", "Hydrogen Bond"],
            correctAnswer: 1,
            explanation: "A covalent bond is a chemical bond that involves the sharing of electron pairs between atoms."
          },
          {
            question: "The nucleus of an atom contains which two particles?",
            options: ["Protons and Electrons", "Neutrons and Electrons", "Protons and Neutrons", "Only Protons"],
            correctAnswer: 2,
            explanation: "The nucleus, the central part of an atom, is made up of protons and neutrons."
          }
        ],
      },
      {
        id: 'periodic-table',
        title: 'Periodic Table',
        description: 'Explore the elements and their properties.',
        modelUrl: GENERIC_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
            {
                question: "What does the atomic number of an element represent?",
                options: ["Number of neutrons", "Number of protons", "Number of electrons", "Total mass"],
                correctAnswer: 1,
                explanation: "The atomic number of an element is the number of protons found in the nucleus of every atom of that element."
            },
            {
                question: "What is the chemical symbol for Gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correctAnswer: 2,
                explanation: "The chemical symbol for Gold is Au, from its Latin name 'aurum'."
            },
            {
                question: "Which group on the periodic table is known as the 'Noble Gases'?",
                options: ["Group 1", "Group 17", "Group 18", "Group 2"],
                correctAnswer: 2,
                explanation: "Group 18 elements are known as the noble gases. They are very unreactive because their outermost electron shells are full."
            },
            {
                question: "The horizontal rows on the periodic table are called what?",
                options: ["Groups", "Periods", "Families", "Blocks"],
                correctAnswer: 1,
                explanation: "The horizontal rows of the periodic table are called periods."
            },
            {
                question: "Which of these elements is a halogen?",
                options: ["Sodium (Na)", "Fluorine (F)", "Helium (He)", "Iron (Fe)"],
                correctAnswer: 1,
                explanation: "Fluorine (F) is in Group 17, which is the family of elements known as the halogens."
            }
        ],
      },
    ],
  },
  {
    id: 'physics',
    title: 'Physics',
    description: 'Understand the fundamental principles of the universe.',
    imageId: 'subject-physics',
    topics: [
       {
        id: 'forces-and-motion',
        title: 'Forces & Motion',
        description: 'Learn about the principles governing movement.',
        modelUrl: GENERIC_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
            {
                question: "According to Newton's First Law, an object at rest stays at rest unless what happens?",
                options: ["It gets heavier", "An external force acts on it", "It gets colder", "Its mass changes"],
                correctAnswer: 1,
                explanation: "Newton's First Law of Motion states that an object will not change its motion unless a force acts on it."
            },
            {
                question: "What is the force that opposes motion between two surfaces in contact?",
                options: ["Gravity", "Inertia", "Friction", "Momentum"],
                correctAnswer: 2,
                explanation: "Friction is the force that resists motion when the surface of one object comes in contact with the surface of another."
            },
            {
                question: "What does the equation F = ma represent?",
                options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "The Law of Gravitation"],
                correctAnswer: 1,
                explanation: "F = ma (Force equals mass times acceleration) is the mathematical representation of Newton's Second Law of Motion."
            },
            {
                question: "What is the force that pulls objects toward the center of the Earth?",
                options: ["Magnetism", "Friction", "Air resistance", "Gravity"],
                correctAnswer: 3,
                explanation: "Gravity is the force of attraction that exists between any two masses, and it's what keeps us on the ground."
            },
            {
                question: "Newton's Third Law states that for every action, there is an equal and what?",
                options: ["Opposite reaction", "Greater reaction", "Smaller reaction", "Delayed reaction"],
                correctAnswer: 0,
                explanation: "Newton's Third Law is famously summarized as: 'For every action, there is an equal and opposite reaction.'"
            }
        ],
      }
    ],
  },
  {
    id: 'biology',
    title: 'Biology',
    description: 'Study living organisms and their vital processes.',
    imageId: 'subject-biology',
    topics: [
       {
        id: 'cell-biology',
        title: 'Cell Biology',
        description: 'Dive into the world of cells, the building blocks of life.',
        modelUrl: CELL_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
            {
                question: "What is known as the 'powerhouse' of the cell?",
                options: ["Nucleus", "Ribosome", "Mitochondrion", "Cell Membrane"],
                correctAnswer: 2,
                explanation: "Mitochondria are responsible for generating most of the cell's supply of adenosine triphosphate (ATP), used as a source of chemical energy."
            },
            {
                question: "Which organelle contains the cell's genetic material (DNA)?",
                options: ["Golgi apparatus", "Nucleus", "Endoplasmic reticulum", "Lysosome"],
                correctAnswer: 1,
                explanation: "The nucleus is the control center of the cell and contains the genetic information in the form of DNA."
            },
            {
                question: "What is the main difference between plant and animal cells?",
                options: ["Animal cells have a nucleus", "Plant cells have a cell wall", "Animal cells have mitochondria", "Plant cells have a cell membrane"],
                correctAnswer: 1,
                explanation: "Plant cells have a rigid cell wall outside the cell membrane, which provides structural support. Animal cells do not have a cell wall."
            },
            {
                question: "What is the process by which plant cells use sunlight to create food?",
                options: ["Respiration", "Transpiration", "Photosynthesis", "Fermentation"],
                correctAnswer: 2,
                explanation: "Photosynthesis is the process used by plants, algae, and some bacteria to convert light energy into chemical energy."
            },
            {
                question: "What is the function of the cell membrane?",
                options: ["To produce energy", "To control what enters and leaves the cell", "To store water", "To create proteins"],
                correctAnswer: 1,
                explanation: "The cell membrane is a semi-permeable barrier that separates the interior of the cell from the outside environment and controls the passage of substances."
            }
        ],
      }
    ],
  },
  {
    id: 'mathematics',
    title: 'Mathematics',
    description: 'Explore the world of numbers, shapes, and patterns.',
    imageId: 'subject-math',
    topics: [
       {
        id: '3d-shapes',
        title: '3D Shapes',
        description: 'Understand the properties of three-dimensional shapes.',
        modelUrl: SHAPES_MODEL,
        ageGroup: 'Beginner',
        quiz: [
            {
                question: "How many faces does a cube have?",
                options: ["4", "6", "8", "12"],
                correctAnswer: 1,
                explanation: "A cube has 6 square faces."
            },
            {
                question: "Which of these shapes has no vertices (corners)?",
                options: ["Pyramid", "Cone", "Sphere", "Cylinder"],
                correctAnswer: 2,
                explanation: "A sphere is a perfectly round geometrical object in three-dimensional space that has no flat faces, edges, or vertices."
            },
            {
                question: "A triangular prism has how many triangular faces?",
                options: ["1", "2", "3", "4"],
                correctAnswer: 1,
                explanation: "A triangular prism has two triangular bases and three rectangular sides."
            },
            {
                question: "What is a 'vertex' on a 3D shape?",
                options: ["A flat surface", "A straight edge", "A corner where edges meet", "The inside space"],
                correctAnswer: 2,
                explanation: "A vertex is a point where two or more edges meet, commonly called a corner."
            },
            {
                question: "How many edges does a cylinder have?",
                options: ["0", "1", "2", "3"],
                correctAnswer: 2,
                explanation: "A cylinder has two circular edges where the flat top and bottom surfaces meet the curved side."
            }
        ],
      }
    ],
  },
  {
    id: 'history',
    title: 'History',
    description: 'Journey through time and explore ancient civilizations.',
    imageId: 'subject-history',
    topics: [
      {
        id: 'egyptian-pyramids',
        title: 'Egyptian Pyramids',
        description: 'Discover the secrets of the ancient pyramids.',
        modelUrl: PYRAMID_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
            {
                question: "For what purpose were the Egyptian pyramids primarily built?",
                options: ["As temples for worship", "As tombs for pharaohs", "As astronomical observatories", "As fortresses for defense"],
                correctAnswer: 1,
                explanation: "The ancient Egyptian pyramids were built as tombs for the pharaohs and their consorts during the Old and Middle Kingdom periods."
            },
            {
                question: "Which is the largest pyramid in Giza?",
                options: ["Pyramid of Khafre", "Pyramid of Menkaure", "The Great Pyramid of Khufu", "The Step Pyramid"],
                correctAnswer: 2,
                explanation: "The Great Pyramid of Giza, built for Pharaoh Khufu, is the largest of the three pyramids in the Giza pyramid complex."
            },
            {
                question: "What mythical creature has the body of a lion and the head of a human, and guards the pyramids at Giza?",
                options: ["Griffin", "Sphinx", "Manticore", "Chimera"],
                correctAnswer: 1,
                explanation: "The Great Sphinx of Giza is a limestone statue of a reclining sphinx that stands on the Giza Plateau on the west bank of the Nile in Giza, Egypt."
            },
            {
                question: "Approximately how many stone blocks were used to build the Great Pyramid of Giza?",
                options: ["About 100,000", "About 500,000", "About 1 million", "About 2.3 million"],
                correctAnswer: 3,
                explanation: "It is estimated that the Great Pyramid was built using around 2.3 million large stone blocks, weighing an average of 2.5 tonnes each."
            },
            {
                question: "Which river was crucial for the construction and location of the pyramids?",
                options: ["The Tigris", "The Euphrates", "The Nile", "The Amazon"],
                correctAnswer: 2,
                explanation: "The Nile River was essential for transporting materials and for the civilization that built the pyramids along its banks."
            }
        ],
      }
    ],
  },
  {
    id: 'first-aid',
    title: 'First Aid',
    description: 'Learn essential life-saving procedures.',
    imageId: 'subject-first-aid',
    topics: [
       {
        id: 'cpr',
        title: 'CPR',
        description: 'Learn Cardiopulmonary Resuscitation.',
        modelUrl: GENERIC_MODEL,
        ageGroup: 'Intermediate',
        quiz: [
            {
                question: "What does CPR stand for?",
                options: ["Cardiac Pulmonary Revival", "Cardiopulmonary Resuscitation", "Chest Pumping Routine", "Cardiac Pressure Release"],
                correctAnswer: 1,
                explanation: "CPR stands for Cardiopulmonary Resuscitation, a lifesaving technique used in many emergencies."
            },
            {
                question: "What is the recommended rate for chest compressions in CPR for all ages?",
                options: ["60-80 per minute", "80-100 per minute", "100-120 per minute", "120-140 per minute"],
                correctAnswer: 2,
                explanation: "The standard rate for chest compressions is 100 to 120 compressions per minute."
            },
            {
                question: "What is the first step you should take when you find someone who may need CPR?",
                options: ["Start chest compressions immediately", "Check the scene for safety", "Give two rescue breaths", "Call a friend"],
                correctAnswer: 1,
                explanation: "Before approaching a victim, you must ensure the scene is safe for you and the person."
            },
            {
                question: "What is the correct ratio of chest compressions to rescue breaths for an adult?",
                options: ["15 compressions to 2 breaths", "30 compressions to 2 breaths", "10 compressions to 1 breath", "5 compressions to 1 breath"],
                correctAnswer: 1,
                explanation: "For adults, the standard ratio is 30 chest compressions followed by 2 rescue breaths."
            },
            {
                question: "How deep should you push for chest compressions on an adult?",
                options: ["About 1 inch (2.5 cm)", "At least 2 inches (5 cm)", "About 3 inches (7.5 cm)", "As deep as you can"],
                correctAnswer: 1,
                explanation: "For adults, compress the chest at least 2 inches (5 cm) but no more than 2.4 inches (6 cm)."
            }
        ],
      }
    ],
  },
];

export function getSubject(subjectId: string): Subject | undefined {
  return subjects.find(subject => subject.id === subjectId);
}

export function getTopic(topicId: string): { subject: Subject; topic: Topic } | undefined {
  for (const subject of subjects) {
    const topic = subject.topics.find(topic => topic.id === topicId);
    if (topic) {
      return { subject, topic };
    }
  }
  return undefined;
}
