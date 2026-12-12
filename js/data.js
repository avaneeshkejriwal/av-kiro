// ===== FINDIT SAMPLE DATA =====

const CATEGORIES = ['Electronics', 'Stationery', 'Clothing', 'Accessories', 'Books', 'ID/Cards', 'Sports', 'Other'];
const LOCATIONS  = ['Library', 'Canteen', 'Main Corridor', 'Science Lab', 'Sports Ground', 'Parking Lot', 'Classroom Block A', 'Classroom Block B', 'Auditorium', 'Bus Stop'];
const COLORS     = ['Black', 'Blue', 'Red', 'Green', 'White', 'Yellow', 'Brown', 'Grey', 'Pink', 'Orange', 'Purple', 'Multicolor'];

const CATEGORY_ICONS = {
  'Electronics': 'fa-laptop', 'Stationery': 'fa-pen', 'Clothing': 'fa-tshirt',
  'Accessories': 'fa-glasses', 'Books': 'fa-book', 'ID/Cards': 'fa-id-card',
  'Sports': 'fa-futbol', 'Other': 'fa-box'
};

// ---- LOST ITEMS ----
const lostItems = [
  {
    id: 'L001', trackingId: 'FI-L-2024-001', type: 'lost',
    name: 'Blue Water Bottle', category: 'Accessories', color: 'Blue',
    brand: 'Milton', description: 'Blue Milton steel water bottle, 1 litre. Has my name written on the bottom.',
    hiddenDetails: 'Has a small Harry Potter sticker on the back and a dent on the left side.',
    location: 'Canteen', dateLost: '2024-11-18', dateReported: '2024-11-19',
    reporter: 'Priya Sharma', class: '10A', email: 'priya.sharma@gmail.com',
    image: null, status: 'active', matches: ['F002']
  },
  {
    id: 'L002', trackingId: 'FI-L-2024-002', type: 'lost',
    name: 'School ID Card', category: 'ID/Cards', color: 'White',
    brand: 'N/A', description: 'School ID card for Rohit Verma, Class 9B. Photo ID with blue lanyard.',
    hiddenDetails: 'Has a scratch across the top right corner and a small sticker of a cricket bat on the back.',
    location: 'Library', dateLost: '2024-11-20', dateReported: '2024-11-20',
    reporter: 'Rohit Verma', class: '9B', email: 'rohit.verma@gmail.com',
    image: null, status: 'active', matches: []
  },
  {
    id: 'L003', trackingId: 'FI-L-2024-003', type: 'lost',
    name: 'Black Laptop Bag', category: 'Accessories', color: 'Black',
    brand: 'Wildcraft', description: 'Black Wildcraft laptop bag with two zipper pockets and padded laptop compartment.',
    hiddenDetails: 'Has a keychain of a small yellow duck on the main zipper and a torn inner lining near the bottom.',
    location: 'Classroom Block A', dateLost: '2024-11-21', dateReported: '2024-11-21',
    reporter: 'Ananya Singh', class: '11C', email: 'ananya.singh@gmail.com',
    image: null, status: 'active', matches: []
  },
  {
    id: 'L004', trackingId: 'FI-L-2024-004', type: 'lost',
    name: 'Maths Textbook', category: 'Books', color: 'Blue',
    brand: 'NCERT', description: 'Class 10 NCERT Mathematics textbook. Blue cover, slightly worn edges.',
    hiddenDetails: 'Has "Arjun 10D" written inside the front cover in red ink, and pages 45-46 are dog-eared.',
    location: 'Library', dateLost: '2024-11-22', dateReported: '2024-11-22',
    reporter: 'Arjun Kumar', class: '10D', email: 'arjun.kumar@gmail.com',
    image: null, status: 'claimed', matches: ['F003']
  },
  {
    id: 'L005', trackingId: 'FI-L-2024-005', type: 'lost',
    name: 'Samsung Earphones', category: 'Electronics', color: 'Black',
    brand: 'Samsung', description: 'Samsung wired earphones with in-ear tips. Black with Samsung branding.',
    hiddenDetails: 'The right earphone has a small white dot of correction fluid on the wire near the jack.',
    location: 'Science Lab', dateLost: '2024-11-23', dateReported: '2024-11-23',
    reporter: 'Meena Pillai', class: '12A', email: 'meena.pillai@gmail.com',
    image: null, status: 'active', matches: []
  },
  {
    id: 'L006', trackingId: 'FI-L-2024-006', type: 'lost',
    name: 'Red Geometry Box', category: 'Stationery', color: 'Red',
    brand: 'Camlin', description: 'Camlin geometry box, red colour with protractor, compass, and scale set.',
    hiddenDetails: 'Has "Class 8C" scratched on the lid and the compass has a bent arm.',
    location: 'Classroom Block B', dateLost: '2024-11-24', dateReported: '2024-11-24',
    reporter: 'Kabir Nair', class: '8C', email: 'kabir.nair@gmail.com',
    image: null, status: 'active', matches: []
  }
];

// ---- FOUND ITEMS ----
const foundItems = [
  {
    id: 'F001', trackingId: 'FI-F-2024-001', type: 'found',
    name: 'ID Card', category: 'ID/Cards', color: 'White',
    brand: 'N/A', description: 'A school student ID card found near the library entrance.',
    hiddenDetails: 'Has a scratch across the top right corner and a small sticker on the back.',
    location: 'Library', dateFound: '2024-11-21', dateReported: '2024-11-21',
    finder: 'Ms. Kavita Rao (Teacher)', finderEmail: 'kavita.rao@gmail.com',
    image: null, status: 'unclaimed', matches: ['L002'],
    publicDescription: 'White student ID card found near library. Blue lanyard attached.'
  },
  {
    id: 'F002', trackingId: 'FI-F-2024-002', type: 'found',
    name: 'Water Bottle', category: 'Accessories', color: 'Blue',
    brand: 'Milton', description: 'Blue steel water bottle found in canteen area.',
    hiddenDetails: 'Has a small sticker on the back and a dent on the left side.',
    location: 'Canteen', dateFound: '2024-11-19', dateReported: '2024-11-19',
    finder: 'Dev Chopra', finderEmail: 'dev.chopra@gmail.com',
    image: null, status: 'claimed', matches: ['L001'],
    publicDescription: 'Blue Milton steel water bottle, found in canteen. Name written on bottom.'
  },
  {
    id: 'F003', trackingId: 'FI-F-2024-003', type: 'found',
    name: 'NCERT Maths Book', category: 'Books', color: 'Blue',
    brand: 'NCERT', description: 'Class 10 Maths textbook found in the library reading section.',
    hiddenDetails: 'Has a name written inside front cover in red ink. Some pages are dog-eared.',
    location: 'Library', dateFound: '2024-11-23', dateReported: '2024-11-23',
    finder: 'Sia Kapoor', finderEmail: 'sia.kapoor@gmail.com',
    image: null, status: 'approved', matches: ['L004'],
    publicDescription: 'Blue NCERT Class 10 Maths textbook, slightly worn. Found in library.'
  },
  {
    id: 'F004', trackingId: 'FI-F-2024-004', type: 'found',
    name: 'Black Backpack', category: 'Accessories', color: 'Black',
    brand: 'Unknown', description: 'Black backpack with multiple pockets found near the sports ground.',
    hiddenDetails: 'Contains a keychain on the zipper. Inner lining is torn at the bottom.',
    location: 'Sports Ground', dateFound: '2024-11-22', dateReported: '2024-11-22',
    finder: 'Coach Ramesh', finderEmail: 'ramesh.coach@gmail.com',
    image: null, status: 'unclaimed', matches: ['L003'],
    publicDescription: 'Black backpack with multiple zipper compartments, found near sports ground.'
  },
  {
    id: 'F005', trackingId: 'FI-F-2024-005', type: 'found',
    name: 'Spectacles', category: 'Accessories', color: 'Black',
    brand: 'Ray-Ban', description: 'Black framed spectacles found in auditorium after assembly.',
    hiddenDetails: 'Right arm has a small tape repair. Prescription lenses — myopia.',
    location: 'Auditorium', dateFound: '2024-11-25', dateReported: '2024-11-25',
    finder: 'Nisha Desai', finderEmail: 'nisha.desai@gmail.com',
    image: null, status: 'unclaimed', matches: [],
    publicDescription: 'Black framed spectacles with prescription lenses, found in auditorium.'
  },
  {
    id: 'F006', trackingId: 'FI-F-2024-006', type: 'found',
    name: 'Geometry Box', category: 'Stationery', color: 'Red',
    brand: 'Camlin', description: 'Red Camlin geometry box found in Classroom Block B.',
    hiddenDetails: 'Has a class label scratched on the lid. Compass has a bent arm.',
    location: 'Classroom Block B', dateFound: '2024-11-25', dateReported: '2024-11-25',
    finder: 'Class Monitor 8A', finderEmail: 'monitor8a@gmail.com',
    image: null, status: 'unclaimed', matches: ['L006'],
    publicDescription: 'Red Camlin geometry box with compass set, found in Classroom Block B.'
  }
];

// ---- CLAIM REQUESTS ----
const claimRequests = [
  {
    id: 'CR001', itemId: 'F002', itemType: 'found', trackingId: 'FI-CR-2024-001',
    claimantName: 'Priya Sharma', class: '10A', email: 'priya.sharma@gmail.com',
    description: 'Blue Milton water bottle with my name on the bottom',
    color: 'Blue', brand: 'Milton',
    uniqueFeatures: 'Has a Harry Potter sticker on the back and a small dent on the left side.',
    locationLost: 'Canteen', dateLost: '2024-11-18',
    photo: null, status: 'approved',
    submittedOn: '2024-11-19', reviewedOn: '2024-11-20',
    adminNotes: 'Description matches perfectly including hidden sticker details.',
    matchScore: 95
  },
  {
    id: 'CR002', itemId: 'F003', itemType: 'found', trackingId: 'FI-CR-2024-002',
    claimantName: 'Arjun Kumar', class: '10D', email: 'arjun.kumar@gmail.com',
    description: 'NCERT Class 10 Maths textbook, blue cover',
    color: 'Blue', brand: 'NCERT',
    uniqueFeatures: 'Written Arjun 10D inside front cover in red pen, pages 45-46 are folded.',
    locationLost: 'Library', dateLost: '2024-11-22',
    photo: null, status: 'pending',
    submittedOn: '2024-11-23', reviewedOn: null,
    adminNotes: '', matchScore: 88
  }
];

// ---- RETURNED ITEMS ----
const returnedItems = [
  {
    id: 'R001', originalLostId: 'L001', originalFoundId: 'F002',
    name: 'Blue Water Bottle', category: 'Accessories',
    owner: 'Priya Sharma', class: '10A',
    returnedOn: '2024-11-21', approvedBy: 'Ms. Kavita Rao',
    trackingId: 'FI-L-2024-001'
  }
];

// ---- NOTIFICATIONS ----
const notifications = [
  { id: 'N001', type: 'match', title: 'Potential Match Found!', message: 'Your lost "Blue Water Bottle" may match a found item. Check it out!', read: false, date: '2024-11-19', link: 'found-items.html' },
  { id: 'N002', type: 'approved', title: 'Claim Approved!', message: 'Your claim for "Blue Water Bottle" has been approved. Collect from Main Office.', read: false, date: '2024-11-20', link: 'dashboard.html' },
  { id: 'N003', type: 'info', title: 'Item Returned', message: 'Your item "Blue Water Bottle" has been marked as successfully returned.', read: true, date: '2024-11-21', link: 'dashboard.html' }
];

// ---- CURRENT USER (simulated) ----
let currentUser = {
  name: 'Priya Sharma', class: '10A', section: 'A',
  email: 'priya.sharma@gmail.com', role: 'student',
  schoolId: 'SCH-10A-042', isLoggedIn: true
};

let adminUser = {
  name: 'Ms. Kavita Rao', email: 'admin@findit.com',
  role: 'admin', isLoggedIn: false
};

// ---- HELPER FUNCTIONS ----
function generateTrackingId(type) {
  const year = new Date().getFullYear();
  const num = Math.floor(Math.random() * 900) + 100;
  return `FI-${type.toUpperCase()}-${year}-${num}`;
}

function getItemIcon(category) {
  return CATEGORY_ICONS[category] || 'fa-box';
}

function formatDate(dateStr) {
  if (!dateStr) return 'Unknown';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getStatusBadge(status) {
  const map = {
    'active': '<span class="status-badge badge-lost">Active</span>',
    'claimed': '<span class="status-badge badge-pending">Claimed</span>',
    'returned': '<span class="status-badge badge-returned">Returned</span>',
    'unclaimed': '<span class="status-badge badge-found">Unclaimed</span>',
    'approved': '<span class="status-badge status-approved">Approved</span>',
    'pending': '<span class="status-badge status-pending">Pending</span>',
    'rejected': '<span class="status-badge status-rejected">Rejected</span>',
    'review': '<span class="status-badge status-review">Under Review</span>'
  };
  return map[status] || `<span class="status-badge">${status}</span>`;
}

function getMatchSuggestions(item, allItems) {
  return allItems.filter(other => {
    if (other.id === item.id) return false;
    if (other.type === item.type) return false;
    const catMatch  = other.category === item.category;
    const colorMatch = other.color && item.color && other.color.toLowerCase() === item.color.toLowerCase();
    const brandMatch = other.brand && item.brand && other.brand.toLowerCase() === item.brand.toLowerCase();
    return catMatch && (colorMatch || brandMatch);
  });
}

// Save to localStorage
function saveData() {
  localStorage.setItem('findit_lost', JSON.stringify(lostItems));
  localStorage.setItem('findit_found', JSON.stringify(foundItems));
  localStorage.setItem('findit_claims', JSON.stringify(claimRequests));
  localStorage.setItem('findit_notifications', JSON.stringify(notifications));
}

function loadData() {
  const lost = localStorage.getItem('findit_lost');
  const found = localStorage.getItem('findit_found');
  const claims = localStorage.getItem('findit_claims');
  const notifs = localStorage.getItem('findit_notifications');
  if (lost)   lostItems.splice(0, lostItems.length, ...JSON.parse(lost));
  if (found)  foundItems.splice(0, foundItems.length, ...JSON.parse(found));
  if (claims) claimRequests.splice(0, claimRequests.length, ...JSON.parse(claims));
  if (notifs) notifications.splice(0, notifications.length, ...JSON.parse(notifs));
}

// Initialize
loadData();
