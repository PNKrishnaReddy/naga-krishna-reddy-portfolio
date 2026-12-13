export const profile = {
    name: 'Naga Krishna Reddy Padala',
    role: 'MERN Full-Stack Developer',
    city: 'Hyderabad, Telangana',
    email: 'krishnareddynaga6@gmail.com',
    phone: '+91 9177815266',
    github: 'https://github.com/PNKrishnaReddy',
    username: 'PNKrishnaReddy',
    linkedin: 'https://www.linkedin.com/in/padala-naga-krishna-reddy-a4a277257/',
    photo: '/profile.jpg',
    resumeDrive: ''
};

export const education = [
    [
        '2022 – 2026',
        'B.Tech in Computer Science and Engineering',
        'VIT-AP, Amaravati',
        'CGPA: 8.60/10'
    ],
    [
        '2020 – 2022',
        'Intermediate (12th)',
        'Sasi Educational Institutes, Velivennu',
        '89.6%'
    ],
    [
        '2019 – 2020',
        'SSC (10th)',
        'Sasi Educational Institutes, Kannur',
        '84.5%'
    ]
];

export const projects = [
    {
        title: 'Vision-Based Gait Abnormality Detection',
        description: 'Extracts body landmarks using pose estimation and classifies walking patterns with machine learning.',
        stack: ['Python', 'MediaPipe', 'Scikit-learn'],
        github: 'https://github.com/PNKrishnaReddy/Gait-Abnormality-Detection',
        image: '/gait.svg'
    },
    {
        title: 'Metal Surface Defect Detection',
        description: 'CNN-based image classification system for identifying six categories of metal surface defects.',
        stack: ['Python', 'TensorFlow', 'CNN'],
        github: 'https://github.com/PNKrishnaReddy/Metal-Surface-Defect-Detection',
        image: '/metal.svg'
    },
    {
        title: 'IoT-Based Accident Alert System',
        description: 'Prototype that detects collisions using impact sensors and alerts registered emergency contacts.',
        stack: ['IoT', 'Sensors', 'Microcontrollers'],
        image: '/iot.svg'
    },
    {
        title: 'CineScope',
        description: 'Movie discovery interface using React and the TMDB API.',
        stack: ['React', 'JavaScript', 'TMDB API'],
        github: 'https://github.com/PNKrishnaReddy/movie-database',
        demo: 'https://movie-database-three-iota.vercel.app/',
        image: '/cinema.svg'
    }
];
