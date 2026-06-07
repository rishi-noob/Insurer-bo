window.IFP = window.IFP || {}; window.IFP.policyCases = [
  {
    id: 'POL-VFQ-2026-8821',
    customerName: 'Ahmed Al-Thani',
    nationality: 'Qatari',
    qatarId: '28475601234',
    dob: '1985-03-15',
    phone: '+974 5512 3456',
    email: 'ahmed.althani@email.qa',
    address: 'Al Sadd, Street 15, Villa 42, Doha',
    productType: 'Motor',
    coverAmount: 85000,
    premium: 2450,
    submittedAt: '2026-06-05T08:30:00',
    slaDeadline: '2026-06-07T08:30:00',
    daysWaiting: 2,
    status: 'Pending',
    priority: true,
    assignedTo: 'current',
    vehicle: {
      make: 'Toyota',
      model: 'Land Cruiser',
      year: 2022,
      colour: 'Pearl White',
      registration: '123456',
      chassis: 'JTMCY7AJ2M4123456',
      previousInsurer: 'Qatar Insurance Company',
      previousExpiry: '2026-06-01',
      idv: 85000,
      coverType: 'Comprehensive'
    },
    quote: {
      basePremium: 2100,
      addOns: [{ name: 'Agency Repair', amount: 350 }],
      totalPremium: 2450,
      paymentStatus: 'Paid'
    },
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qatar_id_front.jpg', status: 'Verified' },
      { id: 'd2', type: 'Driving Licence', name: 'driving_licence.jpg', status: 'Verified' },
      { id: 'd3', type: 'Vehicle Registration', name: 'istimara.pdf', status: 'Unverified' },
      { id: 'd4', type: 'Inspection Report', name: 'inspection_report.pdf', status: 'Unverified' }
    ],
    underwritingFlags: [
      { type: 'info', message: 'AI Risk Score: 82/100 — Low risk profile' },
      { type: 'warning', message: 'Previous claim in 2022 — minor collision (QR 3,200)' }
    ],
    history: [
      { action: 'Case submitted via VFQ platform', user: 'System', time: '2026-06-05 08:30', note: 'Customer completed online application' },
      { action: 'Routed to QIC fallback queue', user: 'System', time: '2026-06-05 08:31', note: 'API integration unavailable — manual review required' }
    ]
  },
  {
    id: 'POL-VFQ-2026-8834',
    customerName: 'Fatima Al-Kuwari',
    nationality: 'Qatari',
    qatarId: '28765432109',
    dob: '1990-07-22',
    phone: '+974 6678 9012',
    email: 'fatima.k@email.qa',
    address: 'West Bay, Tower 3, Apt 1204, Doha',
    productType: 'Travel',
    coverAmount: 500000,
    premium: 890,
    submittedAt: '2026-06-04T14:15:00',
    slaDeadline: '2026-06-06T14:15:00',
    daysWaiting: 3,
    status: 'Under Review',
    priority: true,
    assignedTo: 'current',
    vehicle: null,
    quote: {
      basePremium: 750,
      addOns: [{ name: 'Winter Sports Cover', amount: 140 }],
      totalPremium: 890,
      paymentStatus: 'Paid'
    },
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_fatima.jpg', status: 'Verified' },
      { id: 'd2', type: 'Passport', name: 'passport_scan.pdf', status: 'Verified' }
    ],
    underwritingFlags: [],
    history: [
      { action: 'Case submitted', user: 'System', time: '2026-06-04 14:15', note: '' },
      { action: 'Assigned for review', user: 'Khalid Al-Mansouri', time: '2026-06-05 09:00', note: 'Travel policy — Schengen visa requirement check' }
    ]
  },
  {
    id: 'POL-VFQ-2026-8845',
    customerName: 'Rajesh Kumar',
    nationality: 'Indian',
    qatarId: '29123456789',
    dob: '1988-11-08',
    phone: '+974 3345 6789',
    email: 'rajesh.kumar@gmail.com',
    address: 'Industrial Area, Street 40, Doha',
    productType: 'Motor',
    coverAmount: 35000,
    premium: 1680,
    submittedAt: '2026-06-03T10:00:00',
    slaDeadline: '2026-06-05T10:00:00',
    daysWaiting: 4,
    status: 'More Info Requested',
    priority: false,
    assignedTo: 'current',
    vehicle: {
      make: 'Nissan',
      model: 'Sunny',
      year: 2019,
      colour: 'Silver',
      registration: '789012',
      chassis: 'MDHBN7AD5KG123456',
      previousInsurer: 'Doha Insurance Group',
      previousExpiry: '2026-05-28',
      idv: 35000,
      coverType: 'Third Party'
    },
    quote: {
      basePremium: 1680,
      addOns: [],
      totalPremium: 1680,
      paymentStatus: 'Pending'
    },
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_rajesh.jpg', status: 'Verified' },
      { id: 'd2', type: 'Driving Licence', name: 'licence_rajesh.jpg', status: 'Rejected' },
      { id: 'd3', type: 'Vehicle Registration', name: 'istimara_rajesh.pdf', status: 'Missing' }
    ],
    underwritingFlags: [
      { type: 'warning', message: 'Driving licence image unclear — replacement requested' }
    ],
    history: [
      { action: 'Case submitted', user: 'System', time: '2026-06-03 10:00', note: '' },
      { action: 'More info requested', user: 'Khalid Al-Mansouri', time: '2026-06-04 11:30', note: 'Clear copy of driving licence and vehicle registration required' }
    ]
  },
  {
    id: 'POL-VFQ-2026-8856',
    customerName: 'Mohammed Al-Naimi',
    nationality: 'Qatari',
    qatarId: '28345678901',
    dob: '1975-01-30',
    phone: '+974 7789 0123',
    email: 'm.alnaimi@email.qa',
    address: 'Al Wakra, Zone 91, Doha',
    productType: 'Health',
    coverAmount: 200000,
    premium: 4200,
    submittedAt: '2026-06-02T16:45:00',
    slaDeadline: '2026-06-04T16:45:00',
    daysWaiting: 5,
    status: 'Pending',
    priority: false,
    assignedTo: 'other',
    vehicle: null,
    quote: {
      basePremium: 3800,
      addOns: [{ name: 'Dental Cover', amount: 400 }],
      totalPremium: 4200,
      paymentStatus: 'Paid'
    },
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_mohammed.jpg', status: 'Unverified' },
      { id: 'd2', type: 'Medical Report', name: 'medical_report.pdf', status: 'Unverified' }
    ],
    underwritingFlags: [
      { type: 'warning', message: 'Pre-existing condition declared — diabetes Type 2' }
    ],
    history: [
      { action: 'Case submitted', user: 'System', time: '2026-06-02 16:45', note: 'Family health plan — 4 members' }
    ]
  },
  {
    id: 'POL-VFQ-2026-8867',
    customerName: 'Sarah Williams',
    nationality: 'British',
    qatarId: '29567890123',
    dob: '1992-05-18',
    phone: '+974 5567 8901',
    email: 'sarah.w@outlook.com',
    address: 'The Pearl, Porto Arabia, Doha',
    productType: 'Motor',
    coverAmount: 120000,
    premium: 3200,
    submittedAt: '2026-06-01T09:20:00',
    slaDeadline: '2026-06-03T09:20:00',
    daysWaiting: 6,
    status: 'Issued',
    priority: false,
    assignedTo: 'current',
    vehicle: {
      make: 'BMW',
      model: 'X5',
      year: 2023,
      colour: 'Black',
      registration: '456789',
      chassis: 'WBACV6108L9123456',
      previousInsurer: 'None',
      previousExpiry: null,
      idv: 120000,
      coverType: 'Comprehensive'
    },
    quote: {
      basePremium: 2800,
      addOns: [{ name: 'Zero Depreciation', amount: 400 }],
      totalPremium: 3200,
      paymentStatus: 'Paid'
    },
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_sarah.jpg', status: 'Verified' },
      { id: 'd2', type: 'Driving Licence', name: 'uk_licence.jpg', status: 'Verified' },
      { id: 'd3', type: 'Vehicle Registration', name: 'istimara_sarah.pdf', status: 'Verified' }
    ],
    underwritingFlags: [],
    history: [
      { action: 'Case submitted', user: 'System', time: '2026-06-01 09:20', note: '' },
      { action: 'Policy issued', user: 'Khalid Al-Mansouri', time: '2026-06-02 14:00', note: 'Policy POL-QIC-2026-9912 issued' }
    ]
  },
  {
    id: 'POL-VFQ-2026-8878',
    customerName: 'Hassan Al-Marri',
    nationality: 'Qatari',
    qatarId: '28123456789',
    dob: '1980-09-12',
    phone: '+974 6690 1234',
    email: 'hassan.marri@email.qa',
    address: 'Al Rayyan, Education City, Doha',
    productType: 'Motor',
    coverAmount: 55000,
    premium: 1950,
    submittedAt: '2026-05-30T11:00:00',
    slaDeadline: '2026-06-01T11:00:00',
    daysWaiting: 8,
    status: 'Rejected',
    priority: false,
    assignedTo: 'other',
    vehicle: {
      make: 'Hyundai',
      model: 'Tucson',
      year: 2020,
      colour: 'Blue',
      registration: '345678',
      chassis: 'KM8J3CA12LU123456',
      previousInsurer: 'Qatar Insurance Company',
      previousExpiry: '2026-05-25',
      idv: 55000,
      coverType: 'Comprehensive'
    },
    quote: {
      basePremium: 1950,
      addOns: [],
      totalPremium: 1950,
      paymentStatus: 'Refunded'
    },
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_hassan.jpg', status: 'Verified' },
      { id: 'd2', type: 'Inspection Report', name: 'inspection.pdf', status: 'Rejected' }
    ],
    underwritingFlags: [
      { type: 'warning', message: 'Vehicle failed pre-inspection — structural damage noted' }
    ],
    history: [
      { action: 'Case submitted', user: 'System', time: '2026-05-30 11:00', note: '' },
      { action: 'Policy rejected', user: 'Khalid Al-Mansouri', time: '2026-05-31 15:30', note: 'Underwriting rule — vehicle condition does not meet acceptance criteria' }
    ]
  },
  {
    id: 'POL-VFQ-2026-8889',
    customerName: 'Priya Sharma',
    nationality: 'Indian',
    qatarId: '29876543210',
    dob: '1995-12-03',
    phone: '+974 7712 3456',
    email: 'priya.sharma@yahoo.com',
    address: 'Al Mansoura, Street 22, Doha',
    productType: 'Travel',
    coverAmount: 300000,
    premium: 650,
    submittedAt: '2026-06-06T07:00:00',
    slaDeadline: '2026-06-08T07:00:00',
    daysWaiting: 1,
    status: 'Pending',
    priority: false,
    assignedTo: 'current',
    vehicle: null,
    quote: {
      basePremium: 550,
      addOns: [{ name: 'Trip Cancellation', amount: 100 }],
      totalPremium: 650,
      paymentStatus: 'Paid'
    },
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_priya.jpg', status: 'Unverified' },
      { id: 'd2', type: 'Passport', name: 'passport_priya.pdf', status: 'Unverified' }
    ],
    underwritingFlags: [],
    history: [
      { action: 'Case submitted', user: 'System', time: '2026-06-06 07:00', note: 'Europe trip — 14 days' }
    ]
  },
  {
    id: 'POL-VFQ-2026-8890',
    customerName: 'Abdullah Al-Hajri',
    nationality: 'Qatari',
    qatarId: '28234567890',
    dob: '1978-06-25',
    phone: '+974 5534 5678',
    email: 'abdullah.h@email.qa',
    address: 'Lusail, Marina District, Doha',
    productType: 'Motor',
    coverAmount: 95000,
    premium: 2750,
    submittedAt: '2026-06-06T13:45:00',
    slaDeadline: '2026-06-07T01:45:00',
    daysWaiting: 1,
    status: 'Pending',
    priority: true,
    assignedTo: 'current',
    vehicle: {
      make: 'Mercedes-Benz',
      model: 'E-Class',
      year: 2021,
      colour: 'Grey',
      registration: '567890',
      chassis: 'WDDZF4KB1MA123456',
      previousInsurer: 'Qatar Insurance Company',
      previousExpiry: '2026-06-05',
      idv: 95000,
      coverType: 'Comprehensive'
    },
    quote: {
      basePremium: 2400,
      addOns: [{ name: 'Roadside Assistance', amount: 350 }],
      totalPremium: 2750,
      paymentStatus: 'Paid'
    },
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_abdullah.jpg', status: 'Unverified' },
      { id: 'd2', type: 'Driving Licence', name: 'licence_abdullah.jpg', status: 'Unverified' },
      { id: 'd3', type: 'Vehicle Registration', name: 'istimara_abdullah.pdf', status: 'Unverified' }
    ],
    underwritingFlags: [
      { type: 'info', message: 'AI Risk Score: 91/100 — Excellent profile' }
    ],
    history: [
      { action: 'Case submitted', user: 'System', time: '2026-06-06 13:45', note: 'Renewal — existing QIC customer' }
    ]
  }
];
