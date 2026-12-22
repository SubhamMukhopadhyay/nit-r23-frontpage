/**
 * Narula Institute of Technology — R23 Regulation Practical / Lab Syllabus Database
 * All 11 UG B.Tech Departments × 8 Semesters (88 semesters total)
 * Extracted and verified directly from Syllabus/R_23/*.pdf
 */
(function (global) {
  'use strict';

  var DEPARTMENTS = [
    // ENGINEERING
    { code: 'CSE', group: 'Engineering', name: 'Computer Science & Engineering' },
    { code: 'ECE', group: 'Engineering', name: 'Electronics & Communication Engineering' },
    { code: 'IT', group: 'Engineering', name: 'Information Technology' },
    { code: 'EE', group: 'Engineering', name: 'Electrical Engineering' },
    { code: 'CE', group: 'Engineering', name: 'Civil Engineering' },
    { code: 'ME', group: 'Engineering', name: 'Mechanical Engineering' },
    { code: 'ECS', group: 'Engineering', name: 'Electronics & Computer Science' },
    { code: 'CST', group: 'Engineering', name: 'Computer Science & Technology' },
    { code: 'CSBS', group: 'Engineering', name: 'Computer Science & Business Systems' },
    // SPECIALISATIONS
    { code: 'AIML', group: 'Specialisations', name: 'Computer Science & Engineering (Artificial Intelligence & Machine Learning)', coverCode: 'CSE (AI & ML)' },
    { code: 'DS', group: 'Specialisations', name: 'Data Science' }
  ];

  // Key: Department code -> Semester ('1'..'8') -> Array of { code, name, slug? }
  var SYLLABUS = {
    CSE: {
      '1': [
        { code: 'CS191', name: 'Programming for Problem Solving Lab', slug: 'PPSLab' },
        { code: 'HU191', name: 'Professional Communication Lab', slug: 'CommLab' },
        { code: 'CH(CS)191', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' },
        { code: 'ME(CS)191', name: 'Workshop & Manufacturing Practices Lab', slug: 'WorkshopLab' }
      ],
      '2': [
        { code: 'CS291', name: 'Data Structures Lab', slug: 'DSLab' },
        { code: 'EE(CS)291', name: 'Basic Electrical & Electronics Engineering Lab', slug: 'BEEELab' },
        { code: 'HU292', name: 'Design Thinking', slug: 'DesignThinking' },
        { code: 'PH(CS)291', name: 'Engineering Physics Lab', slug: 'PhysicsLab' },
        { code: 'ME(CS)291', name: 'Engineering Graphics & Design Lab', slug: 'GraphicsLab' }
      ],
      '3': [
        { code: 'CS391', name: 'Computer Organization and Architecture Lab', slug: 'COALab' },
        { code: 'CS392', name: 'Design and Analysis of Algorithms Lab', slug: 'DAALab' },
        { code: 'EC(CS)391', name: 'Digital Electronics Lab', slug: 'DELab' },
        { code: 'CS393', name: 'IT Workshop Lab (SciLab/MATLAB/C++)', slug: 'ITWorkshopLab' }
      ],
      '4': [
        { code: 'CS491', name: 'Operating Systems Lab', slug: 'OSLab' },
        { code: 'CS492', name: 'Computer Networks Lab', slug: 'CNLab' },
        { code: 'CS493', name: 'Programming using Python', slug: 'PythonLab' },
        { code: 'M(CS)491', name: 'Numerical Methods Lab', slug: 'NMLab' },
        { code: 'HU(CS)491', name: 'Soft Skill & Aptitude', slug: 'SoftSkill' }
      ],
      '5': [
        { code: 'CS591', name: 'Artificial Intelligence Lab', slug: 'AILab' },
        { code: 'CS592', name: 'Database Management Systems Lab', slug: 'DBMSLab' },
        { code: 'CS593', name: 'Object Oriented Programming using Java Lab', slug: 'JavaLab' },
        { code: 'CS581', name: 'Internship', slug: 'Internship' }
      ],
      '6': [
        { code: 'CS691', name: 'Web and Internet Technology Lab', slug: 'WITLab' },
        { code: 'CS692', name: 'Machine Learning Lab', slug: 'MLLab' },
        { code: 'CS693', name: 'Software Engineering Lab', slug: 'SELab' }
      ],
      '7': [
        { code: 'CS791', name: 'Neural Networks and Deep Learning Lab', slug: 'NNDLLab' },
        { code: 'CS792A', name: 'Advanced Algorithms Lab', slug: 'AdvAlgoLab' },
        { code: 'CS792B', name: 'Advanced Computer Architecture Lab', slug: 'ACALab' },
        { code: 'CS792C', name: 'Advanced Operating Systems Lab', slug: 'AOSLab' },
        { code: 'CS793', name: 'Major Project-I', slug: 'MajorProject1' }
      ],
      '8': [
        { code: 'CS893A', name: 'Internet of Things Lab', slug: 'IoTLab' },
        { code: 'CS893B', name: 'Image Processing Lab', slug: 'ImageProcessingLab' },
        { code: 'CS893C', name: 'Optimization Techniques Lab', slug: 'OptimizationLab' },
        { code: 'CS881', name: 'Major Project-II', slug: 'MajorProject2' },
        { code: 'CS882', name: 'Grand Viva', slug: 'GrandViva' }
      ]
    },

    CST: {
      '1': [
        { code: 'CT191', name: 'Programming for Problem Solving Lab', slug: 'PPSLab' },
        { code: 'HU191', name: 'Professional Communication Lab', slug: 'CommLab' },
        { code: 'CH(CT)191', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' },
        { code: 'ME(CT)191', name: 'Workshop & Manufacturing Practices Lab', slug: 'WorkshopLab' }
      ],
      '2': [
        { code: 'CT291', name: 'Data Structures Lab', slug: 'DSLab' },
        { code: 'EE(CT)291', name: 'Basic Electrical & Electronics Engineering Lab', slug: 'BEEELab' },
        { code: 'HU292', name: 'Design Thinking Lab', slug: 'DesignThinkingLab' },
        { code: 'PH(CT)291', name: 'Engineering Physics Lab', slug: 'PhysicsLab' },
        { code: 'ME(CT)291', name: 'Engineering Graphics & Design Lab', slug: 'GraphicsLab' }
      ],
      '3': [
        { code: 'CT391', name: 'Computer Organization and Architecture Lab', slug: 'COALab' },
        { code: 'CT392', name: 'Design and Analysis of Algorithms Lab', slug: 'DAALab' },
        { code: 'EC(CT)391', name: 'Digital Electronics Lab', slug: 'DELab' },
        { code: 'CT393', name: 'IT Workshop Lab (SciLab/MATLAB/C++)', slug: 'ITWorkshopLab' }
      ],
      '4': [
        { code: 'CT491', name: 'Operating Systems Lab', slug: 'OSLab' },
        { code: 'CT492', name: 'Computer Networks Lab', slug: 'CNLab' },
        { code: 'CT493', name: 'Programming Lab using Python', slug: 'PythonLab' },
        { code: 'M(CT)491', name: 'Numerical Methods Lab', slug: 'NMLab' },
        { code: 'HU(CT)491', name: 'Soft Skill & Aptitude', slug: 'SoftSkillLab' }
      ],
      '5': [
        { code: 'CT591', name: 'Artificial Intelligence Lab', slug: 'AILab' },
        { code: 'CT592', name: 'Database Management Systems Lab', slug: 'DBMSLab' },
        { code: 'CT593', name: 'Object Oriented Programming using Java Lab', slug: 'JavaLab' },
        { code: 'CT581', name: 'Internship/Industrial Training', slug: 'Internship' }
      ],
      '6': [
        { code: 'CT691', name: 'Web and Internet Technology Lab', slug: 'WITLab' },
        { code: 'CT692', name: 'Machine Learning Lab', slug: 'MLLab' },
        { code: 'CT693', name: 'Software Engineering Lab', slug: 'SELab' }
      ],
      '7': [
        { code: 'CT791', name: 'Artificial Neural Networks and Deep Learning Lab', slug: 'ANNDLLab' },
        { code: 'CT792A', name: 'Advanced Computer Architecture Lab', slug: 'ACALab' },
        { code: 'CT792B', name: 'Advanced Operating Systems Lab', slug: 'AOSLab' },
        { code: 'CT792C', name: 'Advanced Algorithms Lab', slug: 'AdvAlgoLab' },
        { code: 'CT781', name: 'Major Project-I', slug: 'MajorProject1' }
      ],
      '8': [
        { code: 'CS(CT)893A', name: 'Image Processing Lab', slug: 'ImageProcessingLab' },
        { code: 'M(CT)893B', name: 'Optimization Techniques Lab', slug: 'OptimizationLab' },
        { code: 'EC(CT)893C', name: 'Internet of Things Lab', slug: 'IoTLab' },
        { code: 'CT881', name: 'Grand Viva', slug: 'GrandViva' },
        { code: 'CT882', name: 'Major Project-II', slug: 'MajorProject2' }
      ]
    },

    IT: {
      '1': [
        { code: 'IT191', name: 'Programming for Problem Solving Lab', slug: 'PPSLab' },
        { code: 'EE(IT)191', name: 'Basic Electrical and Electronics Engineering Lab', slug: 'BEEELab' },
        { code: 'PH(IT)191', name: 'Engineering Physics-I Lab', slug: 'Physics1Lab' },
        { code: 'HU(IT)191', name: 'Technical Seminar Presentation', slug: 'Seminar' },
        { code: 'ME(IT)191', name: 'Engineering Graphics and Design Lab', slug: 'GraphicsLab' }
      ],
      '2': [
        { code: 'IT291', name: 'Data Structure and Algorithm Lab', slug: 'DSALab' },
        { code: 'CH(IT)291', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' },
        { code: 'HU291', name: 'Professional Communication Lab', slug: 'CommLab' },
        { code: 'ME(IT)291', name: 'Workshop and Manufacturing Practices Lab', slug: 'WorkshopLab' }
      ],
      '3': [
        { code: 'IT391', name: 'Computer Organization and Architecture Lab', slug: 'COALab' },
        { code: 'IT392', name: 'Analog and Digital Electronics Lab', slug: 'ADELab' },
        { code: 'IT393', name: 'Python Programming Lab', slug: 'PythonLab' },
        { code: 'HU(IT)391', name: 'Soft Skill and Aptitude', slug: 'SoftSkill' },
        { code: 'PH(IT)391', name: 'Engineering Physics-II Lab', slug: 'Physics2Lab' }
      ],
      '4': [
        { code: 'IT491', name: 'Object Oriented Programming Lab', slug: 'OOPLab' },
        { code: 'IT492', name: 'Software Engineering Lab', slug: 'SELab' },
        { code: 'IT493', name: 'Operating System Lab', slug: 'OSLab' },
        { code: 'IT494', name: 'R-Programming Lab', slug: 'RLab' },
        { code: 'HU(IT)491', name: 'Seminar and Group Discussion', slug: 'SeminarGD' },
        { code: 'HU(IT)495', name: 'IT Workshop Lab (SciLab/MATLAB/C++)', slug: 'ITWorkshopLab' }
      ],
      '5': [
        { code: 'IT591', name: 'Database Management System Lab', slug: 'DBMSLab' },
        { code: 'IT592', name: 'Computer Networking Lab', slug: 'CNLab' },
        { code: 'IT593', name: 'Design and Analysis of Algorithm Lab', slug: 'DAALab' },
        { code: 'IT594', name: 'Artificial Intelligence Lab', slug: 'AILab' },
        { code: 'IT595A', name: 'E-Commerce and ERP Lab', slug: 'ECommerceLab' },
        { code: 'IT595B', name: 'Mobile Application Development Lab', slug: 'MobileAppLab' },
        { code: 'IT595C', name: 'Microprocessor and Microcontroller Lab', slug: 'MPMCLab' },
        { code: 'IT581', name: 'Minor Project-I', slug: 'MinorProject1' }
      ],
      '6': [
        { code: 'IT691', name: 'Web Technology Lab', slug: 'WebTechLab' },
        { code: 'IT692', name: 'Machine Learning Lab', slug: 'MLLab' },
        { code: 'IT693A', name: 'Computer Graphics and Multimedia Lab', slug: 'CGMLab' },
        { code: 'IT693B', name: 'Digital Image Processing Lab', slug: 'DIPLab' },
        { code: 'IT693C', name: 'Internet of Things Lab', slug: 'IoTLab' },
        { code: 'IT681', name: 'Internship', slug: 'Internship' },
        { code: 'IT682', name: 'Minor Project-II', slug: 'MinorProject2' }
      ],
      '7': [
        { code: 'IT791A', name: 'Cloud Computing Lab', slug: 'CloudLab' },
        { code: 'IT791B', name: 'Internet Technology Lab', slug: 'InternetTechLab' },
        { code: 'IT791C', name: 'Big Data Analytics Lab', slug: 'BigDataLab' },
        { code: 'IT791D', name: 'Pattern Recognition Lab', slug: 'PatternRecLab' },
        { code: 'IT792A', name: 'Soft Computing Lab', slug: 'SoftComputingLab' },
        { code: 'IT792B', name: 'Cyber Security Lab', slug: 'CyberSecurityLab' },
        { code: 'IT792C', name: 'Wireless Ad hoc Network Lab', slug: 'WirelessNetLab' },
        { code: 'IT792D', name: 'NoSQL Database with MongoDB Lab', slug: 'MongoDBLab' },
        { code: 'IT781', name: 'Industrial Training / Internship', slug: 'Internship' },
        { code: 'IT782', name: 'Major Project-I', slug: 'MajorProject1' }
      ],
      '8': [
        { code: 'IT881', name: 'Grand Viva', slug: 'GrandViva' },
        { code: 'IT882', name: 'Major Project-II', slug: 'MajorProject2' }
      ]
    },

    ECE: {
      '1': [
        { code: 'EC191', name: 'Basic Electrical and Electronics Engineering Lab', slug: 'BEEELab' },
        { code: 'PH(EC)191', name: 'Engineering Physics Lab', slug: 'PhysicsLab' },
        { code: 'CS(EC)191', name: 'Programming for Problem Solving Lab', slug: 'PPSLab' },
        { code: 'ME(EC)191', name: 'Engineering Graphics & Design Lab', slug: 'GraphicsLab' },
        { code: 'HU(EC)191', name: 'Soft Skill and Aptitude', slug: 'SoftSkill' }
      ],
      '2': [
        { code: 'CH(EC)291', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' },
        { code: 'ME(EC)291', name: 'Workshop & Manufacturing Practices Lab', slug: 'WorkshopLab' },
        { code: 'EC291', name: 'Circuit Theory & Network Lab', slug: 'CircuitLab' },
        { code: 'HU291', name: 'Professional Communication Lab', slug: 'CommLab' }
      ],
      '3': [
        { code: 'EC391', name: 'Digital Electronics Lab', slug: 'DELab' },
        { code: 'EC393', name: 'Analog Circuits Lab', slug: 'AnalogCircuitsLab' },
        { code: 'CS(EC)391', name: 'Data Structure Lab', slug: 'DSLab' },
        { code: 'HU(EC)391', name: 'Technical Seminar Presentation & Group Discussion', slug: 'SeminarGD' }
      ],
      '4': [
        { code: 'EC491', name: 'EM Theory & Antenna Lab', slug: 'EMAntennaLab' },
        { code: 'EC493', name: 'Analog & Digital Communication Lab', slug: 'ADCLab' },
        { code: 'IT(EC)491', name: 'Database Management System Lab', slug: 'DBMSLab' }
      ],
      '5': [
        { code: 'EC591', name: 'Digital Signal Processing Lab', slug: 'DSPLab' },
        { code: 'EC592', name: 'Microprocessor & Microcontroller Lab', slug: 'MPMCLab' },
        { code: 'EC594A', name: 'Mobile Communication & Network Lab', slug: 'MobileCommLab' },
        { code: 'EC594B', name: 'Embedded Systems Lab', slug: 'EmbeddedLab' },
        { code: 'EC594C', name: 'RF & Microwave Engineering Lab', slug: 'RFMicrowaveLab' },
        { code: 'CS(EC)591A', name: 'Object Oriented Programming using Java Lab', slug: 'JavaLab' },
        { code: 'CS(EC)591B', name: 'Introduction to Quantum Computing Lab', slug: 'QuantumLab' },
        { code: 'CS(EC)591C', name: 'Cloud Computing Lab', slug: 'CloudLab' },
        { code: 'IT(EC)591', name: 'IT Workshop Lab (SciLab/MATLAB/C++)', slug: 'ITWorkshopLab' }
      ],
      '6': [
        { code: 'EC691', name: 'VLSI Design Lab', slug: 'VLSILab' },
        { code: 'EC692', name: 'Control System Lab', slug: 'ControlSystemLab' },
        { code: 'EC693A', name: 'IoT for Communication Lab', slug: 'IoTCommLab' },
        { code: 'EC693B', name: 'Digital Image Processing Lab', slug: 'DIPLab' },
        { code: 'EC693C', name: 'Soft Computing Lab', slug: 'SoftComputingLab' },
        { code: 'CS(EC)691A', name: 'Introduction to AI Lab', slug: 'AILab' },
        { code: 'CS(EC)691B', name: 'Web Technology Lab', slug: 'WebTechLab' },
        { code: 'CS(EC)691C', name: 'Software Engineering Lab', slug: 'SELab' },
        { code: 'EC681', name: 'Industrial Training', slug: 'IndustrialTraining' }
      ],
      '7': [
        { code: 'EC791', name: 'Satellite Communication Lab', slug: 'SatCommLab' },
        { code: 'EC781', name: 'Internship', slug: 'Internship' },
        { code: 'EC782', name: 'Project-I', slug: 'Project1' }
      ],
      '8': [
        { code: 'EC881', name: 'Grand Viva', slug: 'GrandViva' },
        { code: 'EC882', name: 'Project-II', slug: 'Project2' }
      ]
    },

    EE: {
      '1': [
        { code: 'EE191', name: 'Basic Electrical Engineering Laboratory', slug: 'BEELab' },
        { code: 'EC(EE)191', name: 'Analog and Digital Electronic Circuits Laboratory', slug: 'ADECLab' },
        { code: 'HU(EE)191', name: 'Technical Writing Skill', slug: 'TechWriting' },
        { code: 'PH(EE)191', name: 'Engineering Physics Laboratory', slug: 'PhysicsLab' },
        { code: 'ME(EE)191', name: 'Engineering Graphics and Design Laboratory', slug: 'GraphicsLab' }
      ],
      '2': [
        { code: 'EE291', name: 'Electrical Circuit Analysis Laboratory', slug: 'CircuitLab' },
        { code: 'HU291', name: 'Professional Communication Laboratory', slug: 'CommLab' },
        { code: 'CH(EE)291', name: 'Engineering Chemistry Laboratory', slug: 'ChemistryLab' },
        { code: 'ME(EE)291', name: 'Workshop and Manufacturing Practices Laboratory', slug: 'WorkshopLab' }
      ],
      '3': [
        { code: 'EE391', name: 'Electrical and Electronic Measurements Laboratory', slug: 'MeasurementsLab' },
        { code: 'EE392', name: 'Signals and Systems Laboratory', slug: 'SignalsLab' },
        { code: 'EC(EE)391', name: 'Microprocessor and Microcontroller Laboratory', slug: 'MPMCLab' },
        { code: 'CS(EE)391', name: 'Programming for Problem Solving Laboratory', slug: 'PPSLab' },
        { code: 'HU(EE)391', name: 'Technical Presentation', slug: 'TechPresentation' }
      ],
      '4': [
        { code: 'EE491', name: 'Electrical Machines-I Laboratory', slug: 'Machines1Lab' },
        { code: 'EE492', name: 'Control Systems-I Laboratory', slug: 'Control1Lab' },
        { code: 'EC(EE)491', name: 'Digital Signal Processing Laboratory', slug: 'DSPLab' },
        { code: 'CS(EE)491', name: 'Data Structure and Algorithms Laboratory', slug: 'DSALab' },
        { code: 'ME(EE)491', name: 'Computer Aided Design', slug: 'CADLab' }
      ],
      '5': [
        { code: 'EE591', name: 'Electrical Machines-II Laboratory', slug: 'Machines2Lab' },
        { code: 'EE592', name: 'Power System-I Laboratory', slug: 'PowerSystem1Lab' },
        { code: 'EE593', name: 'Power Electronics Laboratory', slug: 'PowerElecLab' },
        { code: 'EE594', name: 'Electrical Workshop', slug: 'ElectricalWorkshop' },
        { code: 'EE595', name: 'Dissertation on Design and Development-I', slug: 'Dissertation1' },
        { code: 'CS(EE)591A', name: 'Database Management System Laboratory', slug: 'DBMSLab' },
        { code: 'CS(EE)591B', name: 'Computer Network Laboratory', slug: 'CNLab' },
        { code: 'CS(EE)591C', name: 'Sensors and IoT Laboratory', slug: 'IoTLab' }
      ],
      '6': [
        { code: 'EE691', name: 'Electric Drives Laboratory', slug: 'ElectricDrivesLab' },
        { code: 'EE692', name: 'Power System-II Laboratory', slug: 'PowerSystem2Lab' },
        { code: 'EE693', name: 'PLC and Automation Laboratory', slug: 'PLCAutomationLab' },
        { code: 'EE694', name: 'Dissertation on Design and Development-II', slug: 'Dissertation2' },
        { code: 'HU(EE)691', name: 'Soft Skill and Aptitude', slug: 'SoftSkill' },
        { code: 'EE681', name: 'Seminar on Industrial Training / Internship', slug: 'Internship' }
      ],
      '7': [
        { code: 'EE791', name: 'Control Systems-II Laboratory', slug: 'Control2Lab' },
        { code: 'EE792', name: 'Electric Vehicles Laboratory', slug: 'EVLab' },
        { code: 'CS(EE)791', name: 'Object Oriented Programming Laboratory', slug: 'OOPLab' },
        { code: 'EC(EE)791A', name: 'Microelectronics and VLSI Laboratory', slug: 'VLSILab' },
        { code: 'EC(EE)791B', name: 'PCB Design and Manufacturing Laboratory', slug: 'PCBLab' },
        { code: 'EE781', name: 'Major Project-I', slug: 'MajorProject1' }
      ],
      '8': [
        { code: 'EC(EE)891', name: 'Digital Image Processing Laboratory', slug: 'DIPLab' },
        { code: 'ME(EE)891', name: 'Power Plant Engineering Laboratory', slug: 'PowerPlantLab' },
        { code: 'ECS(EE)891', name: 'Process Control Laboratory', slug: 'ProcessControlLab' },
        { code: 'EE881', name: 'Grand Viva', slug: 'GrandViva' },
        { code: 'EE882', name: 'Major Project-II', slug: 'MajorProject2' }
      ]
    },

    CE: {
      '1': [
        { code: 'CE191', name: 'Engineering Graphics & Design Lab', slug: 'GraphicsLab' },
        { code: 'PH(CE)191', name: 'Engineering Physics Lab', slug: 'PhysicsLab' },
        { code: 'EE(CE)191', name: 'Basic Electrical Engineering Lab', slug: 'BEELab' },
        { code: 'HU(CE)191', name: 'Technical Report Writing and Language Lab', slug: 'TechWritingLab' },
        { code: 'HU(CE)192', name: 'Competencies in Social Skills', slug: 'SocialSkills' }
      ],
      '2': [
        { code: 'CH(CE)291', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' },
        { code: 'ME(CE)291', name: 'Workshop & Manufacturing Practices Lab', slug: 'WorkshopLab' },
        { code: 'CE291', name: 'AutoCAD Lab', slug: 'AutoCADLab' },
        { code: 'HU(CE)292', name: 'Professional Communication Lab', slug: 'CommLab' }
      ],
      '3': [
        { code: 'CE391', name: 'Surveying Lab', slug: 'SurveyingLab' },
        { code: 'CE392', name: 'Engineering Geology Lab', slug: 'GeologyLab' },
        { code: 'CS(CE)391', name: 'Computer Fundamentals and Programming Lab', slug: 'CFPLab' },
        { code: 'CE393', name: 'Building Planning and Drawing Lab', slug: 'BuildingDrawLab' },
        { code: 'HU(CE)391', name: 'Life Skill', slug: 'LifeSkill' }
      ],
      '4': [
        { code: 'CE491', name: 'Concrete Technology Lab', slug: 'ConcreteLab' },
        { code: 'CE492', name: 'Soil Mechanics Lab-I', slug: 'SoilMechanics1Lab' },
        { code: 'CE493', name: 'Quantity Surveying, Specifications and Valuation', slug: 'QuantitySurvey' },
        { code: 'CS(CE)491', name: 'Numerical Methods Lab', slug: 'NMLab' },
        { code: 'CE494', name: 'Industrial Training', slug: 'IndustrialTraining' },
        { code: 'HU(CE)491', name: 'Quantitative Aptitude, Numerical & Logical Reasoning', slug: 'Aptitude' }
      ],
      '5': [
        { code: 'CE591', name: 'Soil Mechanics Lab-II', slug: 'SoilMechanics2Lab' },
        { code: 'CE592', name: 'Highway and Transportation Engineering Lab', slug: 'HighwayLab' },
        { code: 'CE593', name: 'Environmental Engineering Lab', slug: 'EnvEnggLab' },
        { code: 'PR591', name: 'Minor Project-I', slug: 'MinorProject1' }
      ],
      '6': [
        { code: 'CE691', name: 'Structural Design and Detailing Lab', slug: 'StructuralDesignLab' },
        { code: 'CE692', name: 'Computer Aided Design and Drafting Lab', slug: 'CADDLab' },
        { code: 'CE693', name: 'Industrial Training', slug: 'IndustrialTraining' },
        { code: 'PR691', name: 'Minor Project-II', slug: 'MinorProject2' }
      ],
      '7': [
        { code: 'PR781', name: 'Major Project-I', slug: 'MajorProject1' },
        { code: 'CE782', name: 'Internship', slug: 'Internship' },
        { code: 'HU(CE)791', name: 'Technical Seminar Presentation', slug: 'Seminar' },
        { code: 'HU(CE)792', name: 'Skill Development & Technical Article Writing', slug: 'TechArticle' }
      ],
      '8': [
        { code: 'PR881', name: 'Major Project-II', slug: 'MajorProject2' },
        { code: 'CE882', name: 'Grand Viva', slug: 'GrandViva' }
      ]
    },

    ME: {
      '1': [
        { code: 'ME191', name: 'Engineering Graphics and Design Lab', slug: 'GraphicsLab' },
        { code: 'EE(ME)191', name: 'Basic Electrical and Electronics Engineering Lab', slug: 'BEEELab' },
        { code: 'HU(ME)192', name: 'Design Thinking and Prototyping', slug: 'DesignThinking' },
        { code: 'PH(ME)191', name: 'Engineering Physics Lab', slug: 'PhysicsLab' },
        { code: 'HU(ME)191', name: 'Technical Report Writing & Language Lab', slug: 'TechWritingLab' }
      ],
      '2': [
        { code: 'ME291', name: 'Workshop and Manufacturing Practices Lab', slug: 'WorkshopLab' },
        { code: 'HU291', name: 'Professional Communication Lab', slug: 'CommLab' },
        { code: 'ME291', name: 'AutoCAD Lab', slug: 'AutoCADLab' },
        { code: 'CH(ME)291', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' }
      ],
      '3': [
        { code: 'ME391', name: 'Material Testing Lab', slug: 'MaterialTestingLab' },
        { code: 'ME392', name: 'Manufacturing Process Lab', slug: 'MfgProcessLab' },
        { code: 'HU(ME)391', name: 'Technical Seminar Presentation', slug: 'Seminar' },
        { code: 'CS(ME)391', name: 'Computer Fundamentals and Programming Lab', slug: 'CFPLab' }
      ],
      '4': [
        { code: 'ME491', name: 'Fluid Mechanics & Fluid Machines Lab', slug: 'FluidMechLab' },
        { code: 'ME492', name: 'Machine Drawing', slug: 'MachineDrawing' },
        { code: 'ME493', name: 'Manufacturing Technology Lab', slug: 'MfgTechLab' },
        { code: 'HU(ME)491', name: 'Quantitative Aptitude', slug: 'Aptitude' }
      ],
      '5': [
        { code: 'ME591', name: 'Heat Transfer Lab', slug: 'HeatTransferLab' },
        { code: 'ME592', name: 'Kinematics & Dynamics of Machines Lab', slug: 'KinematicsLab' },
        { code: 'ME593A', name: 'Refrigeration and Air Conditioning Lab', slug: 'RACLab' },
        { code: 'ME593B', name: 'Finite Element Analysis Lab', slug: 'FEALab' },
        { code: 'ME593C', name: 'Metrology & Measurement Lab', slug: 'MetrologyLab' },
        { code: 'EC(ME)591A', name: 'Mechatronics Systems Lab', slug: 'MechatronicsLab' },
        { code: 'EE(ME)591B', name: 'Fluid Power Control Lab', slug: 'FluidPowerLab' },
        { code: 'CS(ME)591C', name: 'Data Base Management System Lab', slug: 'DBMSLab' },
        { code: 'HU(ME)591', name: 'Soft Skill-I', slug: 'SoftSkill1' },
        { code: 'ME594', name: 'Modeling & Simulation of Mechanical Systems', slug: 'ModelingSim' },
        { code: 'ME581', name: 'Minor Project-I', slug: 'MinorProject1' }
      ],
      '6': [
        { code: 'ME691', name: 'Thermal Engineering Lab', slug: 'ThermalLab' },
        { code: 'ME692', name: 'Design Lab', slug: 'DesignLab' },
        { code: 'EC(ME)691A', name: 'Robotics Lab', slug: 'RoboticsLab' },
        { code: 'EE(ME)691B', name: 'Electrical Machines Lab', slug: 'MachinesLab' },
        { code: 'CS(ME)691C', name: 'Artificial Intelligence & Machine Learning Lab', slug: 'AIMLLab' },
        { code: 'HU(ME)691', name: 'Soft Skill-II', slug: 'SoftSkill2' },
        { code: 'ME681', name: 'Industrial Training', slug: 'IndustrialTraining' },
        { code: 'ME682', name: 'Minor Project-II', slug: 'MinorProject2' }
      ],
      '7': [
        { code: 'ME791', name: 'Advanced Manufacturing Technology Lab', slug: 'AdvMfgLab' },
        { code: 'ME792A', name: 'Automobile Engineering Lab', slug: 'AutomobileLab' },
        { code: 'ME792B', name: 'Computer Aided Design Lab', slug: 'CADLab' },
        { code: 'ME792C', name: 'Turbomachinery Lab', slug: 'TurbomachineryLab' },
        { code: 'HU(ME)791', name: 'Seminar & Group Discussion', slug: 'SeminarGD' },
        { code: 'ME781', name: 'Internship', slug: 'Internship' },
        { code: 'ME782', name: 'Major Project-I', slug: 'MajorProject1' }
      ],
      '8': [
        { code: 'ME881', name: 'Grand Viva', slug: 'GrandViva' },
        { code: 'ME882', name: 'Major Project-II', slug: 'MajorProject2' }
      ]
    },

    ECS: {
      '1': [
        { code: 'ECS191', name: 'Basic Electrical and Electronics Engineering Lab', slug: 'BEEELab' },
        { code: 'CS(ECS)192', name: 'Programming for Problem Solving Lab', slug: 'PPSLab' },
        { code: 'PH(ECS)191', name: 'Engineering Physics Lab', slug: 'PhysicsLab' },
        { code: 'ME(ECS)191', name: 'Engineering Graphics & Design Lab', slug: 'GraphicsLab' }
      ],
      '2': [
        { code: 'ECS291', name: 'Data Structure and Algorithm Lab using C/C++', slug: 'DSALab' },
        { code: 'HU291', name: 'Professional Communication Lab', slug: 'CommLab' },
        { code: 'CH(ECS)291', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' },
        { code: 'ME(ECS)291', name: 'Workshop & Manufacturing Practices Lab', slug: 'WorkshopLab' }
      ],
      '3': [
        { code: 'ECS391', name: 'Digital Electronics Lab', slug: 'DELab' },
        { code: 'ECS392', name: 'Computer Organization and Architecture Lab', slug: 'COALab' },
        { code: 'ECS393', name: 'Object Oriented Programming with Java Lab', slug: 'JavaLab' },
        { code: 'EE(ECS)391', name: 'Circuits and Networks Lab', slug: 'CircuitsLab' },
        { code: 'M(ECS)391', name: 'Numerical Method Lab', slug: 'NMLab' }
      ],
      '4': [
        { code: 'ECS491', name: 'Microprocessors and Microcontrollers Lab', slug: 'MPMCLab' },
        { code: 'ECS492', name: 'Operating Systems Lab', slug: 'OSLab' },
        { code: 'ECS493', name: 'Database Management System Lab', slug: 'DBMSLab' },
        { code: 'EC(ECS)491', name: 'Analog Electronics Lab', slug: 'AnalogElecLab' },
        { code: 'ECS494', name: 'Python Programming Lab', slug: 'PythonLab' },
        { code: 'HU(ECS)491', name: 'Technical Report Writing and Seminar Presentation-I', slug: 'Seminar1' }
      ],
      '5': [
        { code: 'ECS591', name: 'Communication Engineering Lab', slug: 'CommEnggLab' },
        { code: 'ECS592', name: 'Internet of Things Lab', slug: 'IoTLab' },
        { code: 'ECS593', name: 'Design & Simulation Lab', slug: 'DesignSimLab' },
        { code: 'ECS581', name: 'Industrial Training', slug: 'IndustrialTraining' },
        { code: 'ECS582', name: 'Minor Project-I', slug: 'MinorProject1' }
      ],
      '6': [
        { code: 'ECS691', name: 'Computer Networking Lab', slug: 'CNLab' },
        { code: 'ECS692', name: 'Control System Engineering Lab', slug: 'ControlLab' },
        { code: 'ECS693', name: 'Artificial Intelligence Lab', slug: 'AILab' },
        { code: 'HU(ECS)691', name: 'Technical Report Writing and Seminar Presentation-II', slug: 'Seminar2' },
        { code: 'ECS681', name: 'Minor Project-II', slug: 'MinorProject2' }
      ],
      '7': [
        { code: 'ECS791', name: 'Industrial Automation Lab', slug: 'AutomationLab' },
        { code: 'ECS792A', name: 'Machine Learning Lab', slug: 'MLLab' },
        { code: 'ECS792B', name: 'Digital Image Processing Lab', slug: 'DIPLab' },
        { code: 'ECS792C', name: 'Embedded System Design Lab', slug: 'EmbeddedLab' },
        { code: 'ECS793A', name: 'Computer Graphics Lab', slug: 'CGLab' },
        { code: 'ECS793B', name: 'Software Engineering Lab', slug: 'SELab' },
        { code: 'ECS793C', name: 'Cloud Computing Lab', slug: 'CloudLab' },
        { code: 'HU(ECS)791', name: 'Business Communication', slug: 'BusinessComm' },
        { code: 'ECS781', name: 'Internship', slug: 'Internship' },
        { code: 'ECS782', name: 'Major Project-I', slug: 'MajorProject1' }
      ],
      '8': [
        { code: 'ECS881', name: 'Grand Viva', slug: 'GrandViva' },
        { code: 'ECS882', name: 'Major Project-II', slug: 'MajorProject2' }
      ]
    },

    CSBS: {
      '1': [
        { code: 'CB191', name: 'Fundamentals of Computer Science Lab', slug: 'FCSLab' },
        { code: 'EE(BS)191', name: 'Principles of Electrical Engineering Lab', slug: 'PEELab' },
        { code: 'PH(BS)191', name: 'Physics for Computing Science Lab', slug: 'PhysicsLab' }
      ],
      '2': [
        { code: 'M(BS)292', name: 'Statistical Methods Lab', slug: 'StatsLab' },
        { code: 'CB291', name: 'Data Structures and Algorithms Lab', slug: 'DSALab' },
        { code: 'EC(BS)291', name: 'Principles of Electronics Lab', slug: 'ElectronicsLab' }
      ],
      '3': [
        { code: 'CB391', name: 'Computer Organization and Architecture Lab', slug: 'COALab' },
        { code: 'CB393', name: 'Object Oriented Programming Lab', slug: 'OOPLab' },
        { code: 'CB394', name: 'Computational Statistics Lab', slug: 'CompStatsLab' },
        { code: 'CB395', name: 'Software Engineering Lab', slug: 'SELab' }
      ],
      '4': [
        { code: 'CB491', name: 'Operating Systems Lab (Unix)', slug: 'OSLab' },
        { code: 'CB492', name: 'Database Management Systems Lab', slug: 'DBMSLab' },
        { code: 'CB493', name: 'Software Design with UML Lab', slug: 'UMLLab' },
        { code: 'M(BS)491', name: 'Operations Research Lab', slug: 'ORLab' }
      ],
      '5': [
        { code: 'CB591', name: 'Design and Analysis of Algorithms Lab', slug: 'DAALab' },
        { code: 'CB592', name: 'Compiler Design Lab (LEX & YACC)', slug: 'CompilerLab' },
        { code: 'BS593', name: 'Design Thinking Lab', slug: 'DesignThinkingLab' },
        { code: 'PE-CB593A', name: 'Conversational Systems Lab', slug: 'ConvSystemsLab' },
        { code: 'PE-CB593B', name: 'Cloud, Microservices and Application Lab', slug: 'CloudMicroLab' },
        { code: 'PE-CB593C', name: 'Machine Learning Lab', slug: 'MLLab' },
        { code: 'PR(BS)591', name: 'Minor Project-I', slug: 'MinorProject1' }
      ],
      '6': [
        { code: 'CB691', name: 'Computer Networks Lab', slug: 'CNLab' },
        { code: 'CB692', name: 'Information Security Lab', slug: 'InfoSecLab' },
        { code: 'CB693', name: 'Artificial Intelligence Lab', slug: 'AILab' },
        { code: 'PE-CB693A', name: 'Robotics and Embedded Systems Lab', slug: 'RoboticsLab' },
        { code: 'PE-CB693B', name: 'Modern Web Applications Lab', slug: 'ModernWebLab' },
        { code: 'PE-CB693B', name: 'Data Mining and Analytics Lab', slug: 'DataMiningLab' }
      ],
      '7': [
        { code: 'CB791', name: 'Usability Design of Software Applications Lab', slug: 'UsabilityLab' },
        { code: 'CB792', name: 'IT Workshop Skylab / MATLAB Lab', slug: 'ITWorkshopLab' },
        { code: 'PE-CB793A', name: 'Cognitive Science and Analytics Lab', slug: 'CogScienceLab' },
        { code: 'PE-CB793B', name: 'Introduction to IoT Lab', slug: 'IoTLab' },
        { code: 'PE-CB793C', name: 'Cryptology Lab', slug: 'CryptologyLab' },
        { code: 'PE-CB794A', name: 'Quantum Computation and Quantum Information Lab', slug: 'QuantumLab' },
        { code: 'PE-CB794B', name: 'Advanced Social, Text and Media Analytics Lab', slug: 'SocialAnalyticsLab' },
        { code: 'PE-CB794C', name: 'Mobile Computing Lab', slug: 'MobileCompLab' },
        { code: 'CB781', name: 'Project Evaluation-I', slug: 'ProjectEval1' }
      ],
      '8': [
        { code: 'BS891', name: 'Services Science and Service Operational Management Lab', slug: 'ServiceSciLab' },
        { code: 'BS892', name: 'IT Project Management Lab', slug: 'ITProjMgmtLab' },
        { code: 'PE-BS894A', name: 'Behavioral Economics Lab', slug: 'BehavEconLab' },
        { code: 'PE-BS894B', name: 'Computational Finance and Modeling Lab', slug: 'CompFinanceLab' },
        { code: 'PE-BS894C', name: 'Psychology Lab', slug: 'PsychologyLab' },
        { code: 'PE-BS894D', name: 'Enterprise Systems Lab', slug: 'EnterpriseLab' },
        { code: 'PE-CS895A', name: 'Advance Finance Lab', slug: 'AdvFinanceLab' },
        { code: 'PE-CS895B', name: 'Image Processing and Pattern Recognition Lab', slug: 'IPPRLab' },
        { code: 'BS881', name: 'Project Evaluation-II', slug: 'ProjectEval2' }
      ]
    },

    AIML: {
      '1': [
        { code: 'AM191', name: 'Programming for Problem Solving Lab', slug: 'PPSLab' },
        { code: 'HU191', name: 'Professional Communication Lab', slug: 'CommLab' },
        { code: 'CH(AM)191', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' },
        { code: 'ME(AM)191', name: 'Workshop & Manufacturing Practices Lab', slug: 'WorkshopLab' }
      ],
      '2': [
        { code: 'AM291', name: 'Data Structures Lab', slug: 'DSLab' },
        { code: 'EE(AM)291', name: 'Basic Electrical and Electronics Engineering Lab', slug: 'BEEELab' },
        { code: 'HU292', name: 'Design Thinking', slug: 'DesignThinking' },
        { code: 'PH(AM)291', name: 'Engineering Physics Lab', slug: 'PhysicsLab' },
        { code: 'ME(AM)291', name: 'Engineering Graphics & Design Lab', slug: 'GraphicsLab' }
      ],
      '3': [
        { code: 'AM391', name: 'Computer Organization and Architecture Lab', slug: 'COALab' },
        { code: 'AM392', name: 'Design and Analysis of Algorithms Lab', slug: 'DAALab' },
        { code: 'EC(AM)391', name: 'Analog and Digital Electronics Lab', slug: 'ADELab' },
        { code: 'AM393', name: 'IT Workshop Lab (SciLab/MATLAB/C++)', slug: 'ITWorkshopLab' }
      ],
      '4': [
        { code: 'AM491', name: 'Operating Systems Lab', slug: 'OSLab' },
        { code: 'M(AM)492', name: 'Numerical Methods Lab', slug: 'NMLab' },
        { code: 'AM493', name: 'Object Oriented Programming Lab using Java', slug: 'JavaLab' },
        { code: 'AM494', name: 'Programming Using Python', slug: 'PythonLab' },
        { code: 'HU(AM)491', name: 'Soft Skill & Aptitude', slug: 'SoftSkill' }
      ],
      '5': [
        { code: 'AM591', name: 'Artificial Intelligence Lab', slug: 'AILab' },
        { code: 'AM592', name: 'Database Management Systems Lab', slug: 'DBMSLab' },
        { code: 'AM593', name: 'Computer Networks Lab', slug: 'CNLab' },
        { code: 'AM581', name: 'Internship/Industrial Training', slug: 'Internship' }
      ],
      '6': [
        { code: 'AM691', name: 'Machine Learning Lab', slug: 'MLLab' },
        { code: 'AM692', name: 'Digital Image Processing Lab', slug: 'DIPLab' },
        { code: 'AM693', name: 'Natural Language Processing Lab', slug: 'NLPLab' }
      ],
      '7': [
        { code: 'AM791', name: 'Neural Networks and Deep Learning Lab', slug: 'NNDLLab' },
        { code: 'AM792A', name: 'Computer Vision Lab', slug: 'CVLab' },
        { code: 'AM792B', name: 'Parallel Computing Lab', slug: 'ParallelCompLab' },
        { code: 'AM792C', name: 'Web Technology Lab', slug: 'WebTechLab' },
        { code: 'AM781', name: 'Major Project-I', slug: 'MajorProject1' }
      ],
      '8': [
        { code: 'CS(AM)893A', name: 'Wireless Sensor Network and IoT Lab', slug: 'WSNIoTLab' },
        { code: 'CS(AM)893B', name: 'Information Theory and Coding Lab', slug: 'ITCLab' },
        { code: 'CS(AM)893C', name: 'Optimization Techniques Lab', slug: 'OptimizationLab' },
        { code: 'PR(AM)881', name: 'Major Project-II', slug: 'MajorProject2' },
        { code: 'AM882', name: 'Grand Viva', slug: 'GrandViva' }
      ]
    },

    DS: {
      '1': [
        { code: 'DS191', name: 'Programming for Problem Solving Lab', slug: 'PPSLab' },
        { code: 'HU191', name: 'Professional Communication Lab', slug: 'CommLab' },
        { code: 'CH(DS)191', name: 'Engineering Chemistry Lab', slug: 'ChemistryLab' },
        { code: 'ME(DS)191', name: 'Workshop & Manufacturing Practices Lab', slug: 'WorkshopLab' }
      ],
      '2': [
        { code: 'DS291', name: 'Data Structures Lab', slug: 'DSLab' },
        { code: 'EE(DS)291', name: 'Basic Electrical and Electronics Engineering Lab', slug: 'BEEELab' },
        { code: 'HU292', name: 'Design Thinking Lab', slug: 'DesignThinkingLab' },
        { code: 'PH(DS)291', name: 'Engineering Physics Lab', slug: 'PhysicsLab' },
        { code: 'ME(DS)291', name: 'Engineering Graphics & Design Lab', slug: 'GraphicsLab' }
      ],
      '3': [
        { code: 'DS391', name: 'Digital Logic and Electronics Lab', slug: 'DLELab' },
        { code: 'DS392', name: 'Computer Organization and Architecture Lab', slug: 'COALab' },
        { code: 'DS393', name: 'Data Handling and Visualization Lab', slug: 'DHVLab' },
        { code: 'DS394', name: 'Introduction to Python Programming Lab', slug: 'PythonLab' }
      ],
      '4': [
        { code: 'DS491', name: 'Operating Systems Lab', slug: 'OSLab' },
        { code: 'DS492', name: 'Computer Networks Lab', slug: 'CNLab' },
        { code: 'DS493', name: 'Programming for Data Science using R Lab', slug: 'DataSciRLab' },
        { code: 'M(DS)491', name: 'Numerical Methods Lab', slug: 'NMLab' }
      ],
      '5': [
        { code: 'DS591', name: 'Artificial Intelligence Lab', slug: 'AILab' },
        { code: 'DS592', name: 'Database Management Systems Lab', slug: 'DBMSLab' },
        { code: 'IT(DS)591', name: 'Object Oriented Programming using Java Lab', slug: 'JavaLab' },
        { code: 'DS581', name: 'Internship/Industrial Training', slug: 'Internship' }
      ],
      '6': [
        { code: 'DS691', name: 'Internet and Web Programming Lab', slug: 'IWPLab' },
        { code: 'DS692', name: 'Machine Learning Lab', slug: 'MLLab' },
        { code: 'DS693', name: 'Business Intelligence and Analytics Lab', slug: 'BIALab' }
      ],
      '7': [
        { code: 'DS791', name: 'Neural Networks and Deep Learning Lab', slug: 'NNDLLab' },
        { code: 'DS792A', name: 'Advanced Algorithms Lab', slug: 'AdvAlgoLab' },
        { code: 'DS792B', name: 'Decision Support Systems and Intelligent Systems', slug: 'DSSLab' },
        { code: 'DS792C', name: 'Parallel and Distributed Computing Lab', slug: 'PDCLab' },
        { code: 'DS793A', name: 'Information Theory and Coding Lab', slug: 'ITCLab' },
        { code: 'DS793B', name: 'Sensor Networks and IoT Lab', slug: 'IoTLab' },
        { code: 'DS793C', name: 'Data Mining and Data Warehouse Lab', slug: 'DMDWLab' },
        { code: 'CS(DS)791A', name: 'Time Series Analysis and Forecasting Lab', slug: 'TimeSeriesLab' },
        { code: 'CS(DS)791B', name: 'Image Processing Lab', slug: 'ImageProcessingLab' },
        { code: 'M(DS)791C', name: 'Optimization Techniques Lab', slug: 'OptimizationLab' },
        { code: 'DS781', name: 'Project', slug: 'Project' }
      ],
      '8': [
        { code: 'DS881', name: 'Project', slug: 'Project' },
        { code: 'DS882', name: 'Grand Viva', slug: 'GrandViva' }
      ]
    }
  };

  global.NIT_SYLLABUS = {
    departments: DEPARTMENTS,
    courses: SYLLABUS
  };
})(window);
