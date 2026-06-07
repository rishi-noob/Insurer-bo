window.IFP = window.IFP || {}; window.IFP.documentCases = [
  {
    id: 'DOC-VFQ-2026-2201',
    caseType: 'Policy',
    linkedCaseId: 'POL-VFQ-2026-8821',
    customerName: 'Ahmed Al-Thani',
    documentTypes: ['Vehicle Registration', 'Inspection Report'],
    submittedAt: '2026-06-05T08:30:00',
    slaDeadline: '2026-06-07T08:30:00',
    status: 'Pending',
    assignedTo: 'current',
    documents: [
      { id: 'd1', type: 'Vehicle Registration', name: 'istimara.pdf', status: 'Unverified' },
      { id: 'd2', type: 'Inspection Report', name: 'inspection_report.pdf', status: 'Unverified' }
    ],
    customerDetails: {
      name: 'Ahmed Al-Thani',
      dob: '1985-03-15',
      qatarId: '28475601234'
    }
  },
  {
    id: 'DOC-VFQ-2026-2212',
    caseType: 'Policy',
    linkedCaseId: 'POL-VFQ-2026-8845',
    customerName: 'Rajesh Kumar',
    documentTypes: ['Driving Licence'],
    submittedAt: '2026-06-03T10:00:00',
    slaDeadline: '2026-06-05T10:00:00',
    status: 'Pending',
    assignedTo: 'current',
    documents: [
      { id: 'd1', type: 'Driving Licence', name: 'licence_rajesh.jpg', status: 'Rejected' }
    ],
    customerDetails: {
      name: 'Rajesh Kumar',
      dob: '1988-11-08',
      qatarId: '29123456789'
    }
  },
  {
    id: 'DOC-VFQ-2026-2223',
    caseType: 'Claim',
    linkedCaseId: 'CLM-VFQ-2026-4401',
    customerName: 'Ahmed Al-Thani',
    documentTypes: ['Police Report', 'Repair Estimate'],
    submittedAt: '2026-06-01T10:30:00',
    slaDeadline: '2026-06-05T10:30:00',
    status: 'Under Review',
    assignedTo: 'current',
    documents: [
      { id: 'd1', type: 'Police Report', name: 'police_report.pdf', status: 'Unverified' },
      { id: 'd2', type: 'Repair Estimate', name: 'estimate_alfuttaim.pdf', status: 'Unverified' }
    ],
    customerDetails: {
      name: 'Ahmed Al-Thani',
      dob: '1985-03-15',
      qatarId: '28475601234'
    }
  },
  {
    id: 'DOC-VFQ-2026-2234',
    caseType: 'Policy',
    linkedCaseId: 'POL-VFQ-2026-8856',
    customerName: 'Mohammed Al-Naimi',
    documentTypes: ['Qatar ID', 'Medical Report'],
    submittedAt: '2026-06-02T16:45:00',
    slaDeadline: '2026-06-04T16:45:00',
    status: 'Pending',
    assignedTo: 'other',
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_mohammed.jpg', status: 'Unverified' },
      { id: 'd2', type: 'Medical Report', name: 'medical_report.pdf', status: 'Unverified' }
    ],
    customerDetails: {
      name: 'Mohammed Al-Naimi',
      dob: '1975-01-30',
      qatarId: '28345678901'
    }
  },
  {
    id: 'DOC-VFQ-2026-2245',
    caseType: 'Claim',
    linkedCaseId: 'CLM-VFQ-2026-4423',
    customerName: 'Rajesh Kumar',
    documentTypes: ['Police Report'],
    submittedAt: '2026-05-16T08:00:00',
    slaDeadline: '2026-05-20T08:00:00',
    status: 'Verified',
    assignedTo: 'current',
    documents: [
      { id: 'd1', type: 'Police Report', name: 'theft_report.pdf', status: 'Verified' }
    ],
    customerDetails: {
      name: 'Rajesh Kumar',
      dob: '1988-11-08',
      qatarId: '29123456789'
    }
  },
  {
    id: 'DOC-VFQ-2026-2256',
    caseType: 'Policy',
    linkedCaseId: 'POL-VFQ-2026-8890',
    customerName: 'Abdullah Al-Hajri',
    documentTypes: ['Qatar ID', 'Driving Licence', 'Vehicle Registration'],
    submittedAt: '2026-06-06T13:45:00',
    slaDeadline: '2026-06-07T01:45:00',
    status: 'Pending',
    assignedTo: 'current',
    documents: [
      { id: 'd1', type: 'Qatar ID', name: 'qid_abdullah.jpg', status: 'Unverified' },
      { id: 'd2', type: 'Driving Licence', name: 'licence_abdullah.jpg', status: 'Unverified' },
      { id: 'd3', type: 'Vehicle Registration', name: 'istimara_abdullah.pdf', status: 'Unverified' }
    ],
    customerDetails: {
      name: 'Abdullah Al-Hajri',
      dob: '1978-06-25',
      qatarId: '28234567890'
    }
  }
];
