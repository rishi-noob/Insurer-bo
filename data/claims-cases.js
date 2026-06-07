window.IFP = window.IFP || {}; window.IFP.claimsCases = [
  {
    id: 'CLM-VFQ-2026-4401',
    policyId: 'POL-QIC-2023-7721',
    customerName: 'Ahmed Al-Thani',
    nationality: 'Qatari',
    phone: '+974 5512 3456',
    email: 'ahmed.althani@email.qa',
    productType: 'Motor',
    claimType: 'Accident',
    incidentDate: '2026-05-28',
    claimAmount: 12500,
    submittedAt: '2026-06-01T10:30:00',
    slaDeadline: '2026-06-05T10:30:00',
    status: 'Pending',
    riskScore: 25,
    riskLevel: 'low',
    assignedTo: 'current',
    incidentDescription: 'Rear-end collision at Al Waab Street intersection. Third party hit from behind while stationary at traffic light.',
    incidentLocation: 'Al Waab Street, Doha',
    garage: 'Al Futtaim Motors — Industrial Area',
    policyVerification: {
      statusAtIncident: 'Active',
      coverType: 'Comprehensive',
      limit: 85000,
      exclusions: ['Racing', 'Off-road use'],
      previousClaims: 1
    },
    evidence: [
      { id: 'e1', type: 'Damage Photos', name: 'rear_damage_1.jpg', status: 'Uploaded' },
      { id: 'e2', type: 'Damage Photos', name: 'rear_damage_2.jpg', status: 'Uploaded' },
      { id: 'e3', type: 'Police Report', name: 'police_report.pdf', status: 'Uploaded' },
      { id: 'e4', type: 'Repair Estimate', name: 'estimate_alfuttaim.pdf', status: 'Uploaded' }
    ],
    fraudSignals: [
      { flag: 'Velocity check', status: 'Clear', detail: 'No unusual claim frequency' },
      { flag: 'Location mismatch', status: 'Clear', detail: 'GPS coordinates match reported location' }
    ],
    adjusterNotes: '',
    history: [
      { action: 'FNOL submitted', user: 'Customer', time: '2026-06-01 10:30', note: 'Via VFQ mobile app' },
      { action: 'Routed to QIC claims queue', user: 'System', time: '2026-06-01 10:31', note: 'Manual review required' }
    ]
  },
  {
    id: 'CLM-VFQ-2026-4412',
    policyId: 'POL-QIC-2023-7834',
    customerName: 'Fatima Al-Kuwari',
    nationality: 'Qatari',
    phone: '+974 6678 9012',
    email: 'fatima.k@email.qa',
    productType: 'Travel',
    claimType: 'Travel Delay',
    incidentDate: '2026-05-20',
    claimAmount: 2400,
    submittedAt: '2026-06-02T14:00:00',
    slaDeadline: '2026-06-06T14:00:00',
    status: 'Under Review',
    riskScore: 15,
    riskLevel: 'low',
    assignedTo: 'current',
    incidentDescription: 'Flight QR 842 to London delayed 8 hours due to technical issue. Additional hotel and meal expenses incurred.',
    incidentLocation: 'Hamad International Airport, Doha',
    garage: null,
    policyVerification: {
      statusAtIncident: 'Active',
      coverType: 'Travel Comprehensive',
      limit: 500000,
      exclusions: ['Pre-existing conditions'],
      previousClaims: 0
    },
    evidence: [
      { id: 'e1', type: 'Flight Confirmation', name: 'boarding_pass.pdf', status: 'Uploaded' },
      { id: 'e2', type: 'Delay Certificate', name: 'delay_cert_qr.pdf', status: 'Uploaded' },
      { id: 'e3', type: 'Hotel Receipt', name: 'hotel_receipt.pdf', status: 'Uploaded' }
    ],
    fraudSignals: [
      { flag: 'Velocity check', status: 'Clear', detail: 'First claim on policy' }
    ],
    adjusterNotes: 'Delay certificate verified with Qatar Airways. Hotel receipt within policy limits.',
    history: [
      { action: 'FNOL submitted', user: 'Customer', time: '2026-06-02 14:00', note: '' },
      { action: 'Under review', user: 'Noura Al-Suwaidi', time: '2026-06-03 09:15', note: 'Verifying delay certificate' }
    ]
  },
  {
    id: 'CLM-VFQ-2026-4423',
    policyId: 'POL-QIC-2022-6543',
    customerName: 'Rajesh Kumar',
    nationality: 'Indian',
    phone: '+974 3345 6789',
    email: 'rajesh.kumar@gmail.com',
    productType: 'Motor',
    claimType: 'Theft',
    incidentDate: '2026-05-15',
    claimAmount: 35000,
    submittedAt: '2026-05-16T08:00:00',
    slaDeadline: '2026-05-20T08:00:00',
    status: 'Pending',
    riskScore: 72,
    riskLevel: 'high',
    assignedTo: 'current',
    incidentDescription: 'Vehicle stolen from parking area near Industrial Area. Reported to police same day.',
    incidentLocation: 'Industrial Area, Street 40, Doha',
    garage: null,
    policyVerification: {
      statusAtIncident: 'Active',
      coverType: 'Comprehensive',
      limit: 35000,
      exclusions: ['Theft without police report within 24h'],
      previousClaims: 0
    },
    evidence: [
      { id: 'e1', type: 'Police Report', name: 'theft_report.pdf', status: 'Uploaded' },
      { id: 'e2', type: 'Vehicle Registration', name: 'istimara_copy.pdf', status: 'Uploaded' }
    ],
    fraudSignals: [
      { flag: 'Velocity check', status: 'Flagged', detail: 'Policy issued 3 months ago — early theft claim' },
      { flag: 'Location mismatch', status: 'Flagged', detail: 'Vehicle last tracked 15km from reported location' },
      { flag: 'Pattern match', status: 'Flagged', detail: 'Similar claim pattern in fraud database' }
    ],
    adjusterNotes: 'Escalated to fraud team. Awaiting investigation report.',
    history: [
      { action: 'FNOL submitted', user: 'Customer', time: '2026-05-16 08:00', note: '' },
      { action: 'Fraud flags raised', user: 'System', time: '2026-05-16 08:05', note: 'Auto-escalation triggered' }
    ]
  },
  {
    id: 'CLM-VFQ-2026-4434',
    policyId: 'POL-QIC-2023-8012',
    customerName: 'Mohammed Al-Naimi',
    nationality: 'Qatari',
    phone: '+974 7789 0123',
    email: 'm.alnaimi@email.qa',
    productType: 'Health',
    claimType: 'Medical',
    incidentDate: '2026-05-25',
    claimAmount: 8500,
    submittedAt: '2026-05-26T11:30:00',
    slaDeadline: '2026-05-30T11:30:00',
    status: 'Approved',
    riskScore: 10,
    riskLevel: 'low',
    assignedTo: 'other',
    incidentDescription: 'Emergency appendectomy at Hamad General Hospital. Covered under inpatient benefit.',
    incidentLocation: 'Hamad General Hospital, Doha',
    garage: null,
    policyVerification: {
      statusAtIncident: 'Active',
      coverType: 'Health — Family Plan',
      limit: 200000,
      exclusions: ['Cosmetic procedures'],
      previousClaims: 2
    },
    evidence: [
      { id: 'e1', type: 'Medical Report', name: 'discharge_summary.pdf', status: 'Uploaded' },
      { id: 'e2', type: 'Hospital Bill', name: 'hospital_invoice.pdf', status: 'Uploaded' }
    ],
    fraudSignals: [],
    adjusterNotes: 'Standard procedure — approved at billed amount.',
    history: [
      { action: 'FNOL submitted', user: 'Customer', time: '2026-05-26 11:30', note: '' },
      { action: 'Claim approved', user: 'Noura Al-Suwaidi', time: '2026-05-28 16:00', note: 'QR 8,500 approved — settlement initiated' }
    ]
  },
  {
    id: 'CLM-VFQ-2026-4445',
    policyId: 'POL-QIC-2023-8156',
    customerName: 'Sarah Williams',
    nationality: 'British',
    phone: '+974 5567 8901',
    email: 'sarah.w@outlook.com',
    productType: 'Motor',
    claimType: 'Accident',
    incidentDate: '2026-06-03',
    claimAmount: 18500,
    submittedAt: '2026-06-04T09:00:00',
    slaDeadline: '2026-06-08T09:00:00',
    status: 'Referred',
    riskScore: 45,
    riskLevel: 'medium',
    assignedTo: 'current',
    incidentDescription: 'Side impact collision at roundabout. Significant damage to driver side door and panel.',
    incidentLocation: 'Lusail Boulevard Roundabout, Doha',
    garage: 'BMW Service Centre — West Bay',
    policyVerification: {
      statusAtIncident: 'Active',
      coverType: 'Comprehensive',
      limit: 120000,
      exclusions: ['Racing'],
      previousClaims: 0
    },
    evidence: [
      { id: 'e1', type: 'Damage Photos', name: 'side_damage.jpg', status: 'Uploaded' },
      { id: 'e2', type: 'Police Report', name: 'accident_report.pdf', status: 'Uploaded' },
      { id: 'e3', type: 'Repair Estimate', name: 'bmw_estimate.pdf', status: 'Uploaded' }
    ],
    fraudSignals: [
      { flag: 'Estimate variance', status: 'Flagged', detail: 'Repair estimate 40% above market average for damage type' }
    ],
    adjusterNotes: 'Estimate seems high — referred to senior adjuster for review.',
    history: [
      { action: 'FNOL submitted', user: 'Customer', time: '2026-06-04 09:00', note: '' },
      { action: 'Referred to senior', user: 'Noura Al-Suwaidi', time: '2026-06-05 10:30', note: 'Estimate review required — Omar Al-Khalifi assigned' }
    ]
  },
  {
    id: 'CLM-VFQ-2026-4456',
    policyId: 'POL-QIC-2023-8290',
    customerName: 'Hassan Al-Marri',
    nationality: 'Qatari',
    phone: '+974 6690 1234',
    email: 'hassan.marri@email.qa',
    productType: 'Motor',
    claimType: 'Accident',
    incidentDate: '2026-05-10',
    claimAmount: 5200,
    submittedAt: '2026-05-11T15:00:00',
    slaDeadline: '2026-05-15T15:00:00',
    status: 'Rejected',
    riskScore: 85,
    riskLevel: 'high',
    assignedTo: 'other',
    incidentDescription: 'Claim for windshield replacement. Customer states rock impact on Salwa Road.',
    incidentLocation: 'Salwa Road, Doha',
    garage: 'Quick Fix Auto Glass',
    policyVerification: {
      statusAtIncident: 'Lapsed',
      coverType: 'Comprehensive',
      limit: 55000,
      exclusions: ['Glass damage without comprehensive add-on'],
      previousClaims: 3
    },
    evidence: [
      { id: 'e1', type: 'Damage Photos', name: 'windshield.jpg', status: 'Uploaded' }
    ],
    fraudSignals: [
      { flag: 'Policy status', status: 'Flagged', detail: 'Policy lapsed 5 days before incident date' },
      { flag: 'Velocity check', status: 'Flagged', detail: '4th claim in 12 months' }
    ],
    adjusterNotes: 'Rejected — policy not active at time of incident.',
    history: [
      { action: 'FNOL submitted', user: 'Customer', time: '2026-05-11 15:00', note: '' },
      { action: 'Claim rejected', user: 'Noura Al-Suwaidi', time: '2026-05-13 11:00', note: 'Policy lapsed — no coverage at incident date' }
    ]
  },
  {
    id: 'CLM-VFQ-2026-4467',
    policyId: 'POL-QIC-2026-9912',
    customerName: 'Abdullah Al-Hajri',
    nationality: 'Qatari',
    phone: '+974 5534 5678',
    email: 'abdullah.h@email.qa',
    productType: 'Motor',
    claimType: 'Accident',
    incidentDate: '2026-06-05',
    claimAmount: 9800,
    submittedAt: '2026-06-06T08:15:00',
    slaDeadline: '2026-06-07T20:15:00',
    status: 'Pending',
    riskScore: 20,
    riskLevel: 'low',
    assignedTo: 'current',
    incidentDescription: 'Minor front bumper damage from parking incident. No third party involved.',
    incidentLocation: 'Marina Mall Parking, Lusail',
    garage: 'Mercedes-Benz Service — Lusail',
    policyVerification: {
      statusAtIncident: 'Active',
      coverType: 'Comprehensive',
      limit: 95000,
      exclusions: ['Racing'],
      previousClaims: 0
    },
    evidence: [
      { id: 'e1', type: 'Damage Photos', name: 'bumper_damage.jpg', status: 'Uploaded' },
      { id: 'e2', type: 'Repair Estimate', name: 'mb_estimate.pdf', status: 'Uploaded' }
    ],
    fraudSignals: [
      { flag: 'Velocity check', status: 'Clear', detail: 'First claim — new policy' }
    ],
    adjusterNotes: '',
    history: [
      { action: 'FNOL submitted', user: 'Customer', time: '2026-06-06 08:15', note: 'Self-reported parking damage' }
    ]
  }
];
