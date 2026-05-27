const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({ size: 'A4', margins: { top: 72, bottom: 72, left: 72, right: 72 } });
const out = fs.createWriteStream('SikkimTrails_Project_Report.pdf');
doc.pipe(out);

const PW = 595.28;
const PH = 841.89;
const ML = 72, MR = 72, MT = 72, MB = 72;
const TW = PW - ML - MR;

const NRM = 'Times-Roman';
const BLD = 'Times-Bold';
const ITL = 'Times-Italic';

// ─── helpers ────────────────────────────────────────────────────────────────

function p(text, extra) {
  doc.font(NRM).fontSize(12).fillColor('black');
  doc.text(text, ML, doc.y, Object.assign({ width: TW, align: 'justify', lineGap: 3 }, extra || {}));
  doc.moveDown(0.55);
}

function h1(num, title) {
  doc.moveDown(0.6);
  doc.font(BLD).fontSize(13).fillColor('black');
  doc.text((num ? num + '. ' : '') + title, ML, doc.y, { width: TW });
  doc.moveDown(0.5);
}

function h2(num, title) {
  doc.moveDown(0.3);
  doc.font(BLD).fontSize(12).fillColor('black');
  doc.text(num + ' ' + title, ML, doc.y, { width: TW });
  doc.moveDown(0.35);
}

function bull(text) {
  doc.font(NRM).fontSize(12).fillColor('black');
  doc.text('\u2022  ' + text, ML + 18, doc.y, { width: TW - 18, lineGap: 3 });
  doc.moveDown(0.3);
}

function np() { doc.addPage(); }

function figCaption(text) {
  doc.moveDown(0.3);
  doc.font(ITL).fontSize(10).fillColor('#444444');
  doc.text(text, ML, doc.y, { width: TW, align: 'center' });
  doc.moveDown(0.7);
  doc.fillColor('black');
}

// ─── box drawing ────────────────────────────────────────────────────────────
function box(x, y, w, h, label, sub, fill) {
  doc.rect(x, y, w, h).fillAndStroke(fill || '#EBF4FF', '#2A6DD9').fillColor('black');
  doc.font(BLD).fontSize(9).fillColor('#1A3A6B');
  const ly = sub ? y + h / 2 - 10 : y + h / 2 - 5;
  doc.text(label, x + 3, ly, { width: w - 6, align: 'center' });
  if (sub) {
    doc.font(NRM).fontSize(8).fillColor('#333');
    doc.text(sub, x + 3, y + h / 2 + 2, { width: w - 6, align: 'center' });
  }
  doc.fillColor('black').strokeColor('black').lineWidth(0.5);
}

function arrow(x1, y1, x2, y2) {
  doc.moveTo(x1, y1).lineTo(x2, y2).strokeColor('#2A6DD9').lineWidth(1.2).stroke();
  const a = Math.atan2(y2 - y1, x2 - x1), hs = 7;
  doc.moveTo(x2, y2)
     .lineTo(x2 - hs * Math.cos(a - 0.4), y2 - hs * Math.sin(a - 0.4))
     .lineTo(x2 - hs * Math.cos(a + 0.4), y2 - hs * Math.sin(a + 0.4))
     .closePath().fillAndStroke('#2A6DD9', '#2A6DD9');
  doc.strokeColor('black').lineWidth(0.5).fillColor('black');
}

// ─── table ───────────────────────────────────────────────────────────────────
function table(headers, rows, colW, opts) {
  opts = opts || {};
  const sx = opts.x || ML;
  const rh = opts.rowH || 20;
  const fs = opts.fsize || 9.5;
  let ty = doc.y;
  if (ty + rh * (rows.length + 1) > PH - MB - 10) { np(); ty = MT; }

  headers.forEach((h, ci) => {
    const cx = sx + colW.slice(0, ci).reduce((a, b) => a + b, 0);
    doc.rect(cx, ty, colW[ci], rh).fillAndStroke('#D6E8FF', '#2A6DD9');
    doc.font(BLD).fontSize(fs).fillColor('#1A3A6B');
    doc.text(h, cx + 3, ty + rh / 2 - fs / 2, { width: colW[ci] - 6 });
  });
  ty += rh;

  rows.forEach((row, ri) => {
    const fill = ri % 2 === 0 ? '#FFFFFF' : '#F4F8FF';
    row.forEach((cell, ci) => {
      const cx = sx + colW.slice(0, ci).reduce((a, b) => a + b, 0);
      doc.rect(cx, ty, colW[ci], rh).fillAndStroke(fill, '#AAAAAA');
      doc.font(NRM).fontSize(fs).fillColor('black');
      doc.text(String(cell), cx + 3, ty + rh / 2 - fs / 2, { width: colW[ci] - 6 });
    });
    ty += rh;
  });
  doc.y = ty + 8;
  doc.fillColor('black').strokeColor('black').lineWidth(0.5);
}

// ════════════════════════════════════════════════════════════════════════════
// COVER PAGE
// ════════════════════════════════════════════════════════════════════════════
doc.font(BLD).fontSize(22).fillColor('#1A3A6B');
doc.text('National Institute of', ML, 100, { width: TW, align: 'center' });
doc.text('Technology, Sikkim', ML, doc.y, { width: TW, align: 'center' });

doc.moveDown(2);
doc.font(BLD).fontSize(13).fillColor('black');
doc.text('DATABASE MANAGEMENT SYSTEMS LABORATORY', ML, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.7);
doc.font(NRM).fontSize(12).fillColor('black');
doc.text('(CS14201 / AI14201)', ML, doc.y, { width: TW, align: 'center' });

doc.moveDown(2.2);
doc.font(NRM).fontSize(12).fillColor('black');
doc.text('Project Report on', ML, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.6);
doc.font(BLD).fontSize(17).fillColor('#1A3A6B');
doc.text('SikkimTrails – Tourism Management', ML, doc.y, { width: TW, align: 'center' });
doc.text('System for Sikkim', ML, doc.y, { width: TW, align: 'center' });

doc.moveDown(2.5);
doc.font(BLD).fontSize(12).fillColor('black');
doc.text('Submitted by:', ML, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.5);
doc.font(NRM).fontSize(12);
doc.text('Rohit Gurung (B240057CS)', ML, doc.y, { width: TW, align: 'center' });
doc.text('Pravesh Sharma (B240019AI)', ML, doc.y, { width: TW, align: 'center' });
doc.text('Ankit Rawat (B240032CS)', ML, doc.y, { width: TW, align: 'center' });
doc.text('Nabhonil Karmakar Roy (B240052CS)', ML, doc.y, { width: TW, align: 'center' });

doc.moveDown(2);
doc.font(BLD).fontSize(12);
doc.text('Submitted to:', ML, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.5);
doc.font(NRM).fontSize(12);
doc.text('Dr. Pankaj Kumar Kesarwani', ML, doc.y, { width: TW, align: 'center' });
doc.text('(Assistant Professor)', ML, doc.y, { width: TW, align: 'center' });

doc.moveDown(2.5);
doc.font(BLD).fontSize(13).fillColor('#1A3A6B');
doc.text('DEPARTMENT OF COMPUTER SCIENCE &', ML, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.3);
doc.text('ENGINEERING', ML, doc.y, { width: TW, align: 'center' });

// ════════════════════════════════════════════════════════════════════════════
// TABLE OF CONTENTS
// ════════════════════════════════════════════════════════════════════════════
np();
doc.font(BLD).fontSize(15).fillColor('black');
doc.text('Table of Contents', ML, MT, { width: TW, align: 'center' });
doc.moveDown(1.5);

const toc = [
  'Abstract',
  '1. Introduction',
  '2. Literature Review',
  '3. Problem Statement',
  '4. Objectives',
  '5. Database Description',
  '6. System Design',
  '7. Backend Architecture and API Design',
  '8. Frontend Implementation',
  '9. Application Workflow',
  '10. Results and Discussion',
  '11. Conclusion',
  '12. Future Scope',
  '13. References',
];

toc.forEach(item => {
  doc.font(NRM).fontSize(12).fillColor('black');
  doc.text(item, ML + 30, doc.y, { width: TW - 30 });
  doc.moveDown(0.45);
});

// ════════════════════════════════════════════════════════════════════════════
// ABSTRACT
// ════════════════════════════════════════════════════════════════════════════
np();
doc.font(BLD).fontSize(14).fillColor('black');
doc.text('Abstract', ML, MT, { width: TW, align: 'center' });
doc.moveDown(1);

p('This project focuses on developing SikkimTrails — a full-stack Tourism Management System for Sikkim built on a normalized relational PostgreSQL database. The main objective is to create a unified digital platform where tourists can discover destinations, browse tour packages, book trips, and submit reviews, with all data stored in and served from a live relational database containing no static or mocked content.');
p('The system is built around an eight-table normalized database schema covering destinations, attractions, accommodations, healthcare facilities, tour packages, bookings, reviews, and users. A twelve-endpoint RESTful API backend powered by Express.js and PostgreSQL serves all data to a fully dynamic React frontend, demonstrating end-to-end application of core DBMS concepts including ER modelling, normalization to Third Normal Form (3NF), SQL JOIN queries, parameterized queries, and transactional data integrity.');
p('The project involves all major stages of a DBMS application: requirements analysis, ER diagram design, schema creation, data normalization, seed data insertion, API development with complex SQL queries, and frontend integration. A complete booking and review workflow was implemented to demonstrate real-world database read and write operations. The system serves as a practical, interactive demonstration that a well-designed relational database can power a production-grade web application.');

// ════════════════════════════════════════════════════════════════════════════
// 1. INTRODUCTION
// ════════════════════════════════════════════════════════════════════════════
np();
h1('1', 'Introduction');

h2('1.1', 'Background');
p('Sikkim is one of the most sought-after tourism destinations in India, renowned for its Himalayan landscapes, ancient monasteries, diverse ecosystems, and cultural heritage. The state hosts eight major tourism zones — Gangtok, Namchi, Ravangla, Pelling, Yuksom, North Sikkim, Zuluk, and Singtam — each offering distinct attractions, accommodations, and tour packages. Despite the growing volume of tourist traffic, information about these destinations, their packages, accommodations, and facilities remains scattered across multiple disconnected sources, making trip planning inefficient for tourists.');
p('Relational database management systems provide the ideal foundation for consolidating such interrelated information. The entities in tourism — destinations, packages, bookings, reviews — form natural relational structures that are well-suited to a normalized relational schema. This project applies DBMS principles to build a real, working tourism web application entirely backed by a PostgreSQL relational database.');

h2('1.2', 'Need for a Digital Tourism Platform');
p('A tourist planning a visit to Sikkim currently needs to consult travel blogs, hotel booking platforms, government portals, and local tour operators separately. There is no single system that consolidates destination information, available tour packages, accommodation options, healthcare facilities, and a booking mechanism into one database-driven platform. This fragmentation results in poor user experience and makes data-driven tourism management impossible.');
p('A database-driven platform eliminates this fragmentation. With a normalized relational schema and a RESTful API, the system can serve accurate, up-to-date, and consistent information to any number of users simultaneously, with full referential integrity maintained at the database level.');

h2('1.3', 'Motivation for the Project');
p('The motivation for this project is to apply DBMS concepts learned in the course — entity-relationship modelling, normalization, SQL, JOINs, constraints, and transactional integrity — to a real-world system that produces a tangible, usable web application. Rather than demonstrating these concepts through isolated exercises, the project shows how they come together in a complete system where every user interaction — browsing a destination, making a booking, writing a review — translates directly into SQL operations on a PostgreSQL database.');
p('The project also demonstrates that full-stack development without mocked data is both achievable and instructive: every piece of information visible in the application is stored in and served from the database, making the DBMS the true backbone of the system.');

// ════════════════════════════════════════════════════════════════════════════
// 2. LITERATURE REVIEW
// ════════════════════════════════════════════════════════════════════════════
np();
h1('2', 'Literature Review');

h2('2.1', 'Traditional Tourism Information Systems');
p('Early tourism information systems were largely static HTML websites and PDF-based brochures that provided destination information without any database backend. Buhalis and Law [1] reviewed the evolution of tourism information technologies and observed that the shift from static content to database-driven dynamic web systems dramatically improved the depth, freshness, and interactivity of tourism information available to travellers. Sheldon [2] proposed one of the earliest conceptual schemas for a tourism information system, identifying destinations, accommodations, activities, and itineraries as the core entities — a model that closely parallels the schema designed for this project.');

h2('2.2', 'Database-Driven Web Applications');
p('The adoption of relational database management systems in hospitality and tourism has been well studied. Sigala [3] demonstrated that normalized schemas reduce data anomalies in hotel and package management systems compared to flat-file approaches, and emphasized the importance of foreign key constraints for booking integrity. The theoretical foundations — Codd\'s relational model, functional dependencies, and normal forms — are documented extensively in Elmasri and Navathe [4] and Silberschatz et al. [5], which formed the theoretical basis for the schema design in this project.');
p('On the web application side, Fielding [6] introduced the REST architectural style, which defines how HTTP methods map to database CRUD operations and has since become the standard for web API design. The PERN stack (PostgreSQL, Express, React, Node.js) has emerged as a popular choice for data-intensive web applications because of its fully JavaScript-based toolchain [7].');

h2('2.3', 'Gaps in Existing Systems');
p('Despite significant progress in tourism web platforms, most existing systems either rely on third-party booking APIs rather than managing their own relational database, or they use document-oriented NoSQL databases that sacrifice referential integrity for flexibility. This project addresses this gap by building a fully relational, normalized, constraint-enforced database-first system. Additionally, most academic DBMS projects demonstrate concepts through isolated queries rather than complete user-facing applications — this project bridges that gap by deploying the database as the backend of a fully functional web application.');

// ════════════════════════════════════════════════════════════════════════════
// 3. PROBLEM STATEMENT
// ════════════════════════════════════════════════════════════════════════════
np();
h1('3', 'Problem Statement');
p('Tourists planning a visit to Sikkim lack access to a unified digital platform that consolidates destination information, tour packages, accommodation options, healthcare facilities, and booking capabilities into a single database-driven system. Existing sources are fragmented, non-interactive, and rely on static content that cannot reflect real-time data updates.');
p('Furthermore, from an academic perspective, existing DBMS demonstrations tend to be limited to standalone SQL queries and schema exercises without showing how a relational database powers a complete, interactive web application. There is a need for a project-level implementation that demonstrates the full lifecycle of DBMS application development — from ER modelling and normalization to SQL query execution within a live, user-facing system.');
p('This project addresses both problems by designing and implementing SikkimTrails — a tourism management web application for Sikkim where every user interaction is backed by real SQL operations on a normalized PostgreSQL database, demonstrating that DBMS concepts are the foundation of real, production-grade software.');

// ════════════════════════════════════════════════════════════════════════════
// 4. OBJECTIVES
// ════════════════════════════════════════════════════════════════════════════
h1('4', 'Objectives');
p('In order to build the SikkimTrails Tourism Management System and demonstrate DBMS concepts, the project focuses on the following objectives:');

const objs = [
  'Database Schema Design – Design a normalized eight-table relational schema for the Sikkim tourism domain, maintained in Third Normal Form (3NF), with appropriate primary keys, foreign keys, and data type constraints enforced in PostgreSQL.',
  'ER Diagram and Relationship Modelling – Create a complete Entity-Relationship (ER) diagram capturing all entities, attributes, and relationships before translating them into relational tables.',
  'SQL Implementation – Implement all tables, constraints, and seed data in PostgreSQL. Write complex SQL queries including multi-table JOINs, parameterized queries, conditional WHERE clauses with ILIKE, and UPDATE operations.',
  'RESTful API Development – Develop twelve RESTful API endpoints using Express.js and the pg library, exposing all database operations through clean HTTP interfaces covering authentication, destination browsing, package listing, booking management, and review operations.',
  'Dynamic Frontend Integration – Build a fully dynamic React single-page application where every page is powered by live API calls to the database with no hardcoded or mocked data anywhere in the system.',
  'Demonstrate Complete DBMS Workflow – Show the complete lifecycle: ER modelling → normalization → schema creation → data insertion → SQL query execution → API serving → frontend rendering.',
];
objs.forEach((o, i) => {
  doc.font(NRM).fontSize(12).fillColor('black');
  doc.text((i + 1) + '. ' + o, ML + 12, doc.y, { width: TW - 12, align: 'justify', lineGap: 3 });
  doc.moveDown(0.5);
});

// ════════════════════════════════════════════════════════════════════════════
// 5. DATABASE DESCRIPTION
// ════════════════════════════════════════════════════════════════════════════
np();
h1('5', 'Database Description');

h2('5.1', 'Overview');
p('The database powering SikkimTrails consists of eight interrelated tables that together model the complete tourism domain for Sikkim. Each table represents a distinct entity, and relationships between entities are maintained through foreign key constraints enforced by PostgreSQL. The database contains seed data representing eight real Sikkim destinations, 15 attractions, 10 accommodations, 6 healthcare facilities, 7 tour packages, and multiple user accounts.');

h2('5.2', 'Table Descriptions');
table(
  ['Table', 'Primary Key', 'Foreign Keys', 'Key Columns'],
  [
    ['users', 'user_id', '—', 'name, email, password (bcrypt), role'],
    ['destination', 'destination_id', '—', 'name, district, description, best_season'],
    ['attraction', 'attraction_id', 'destination_id', 'name, type, entry_fee'],
    ['accommodation', 'accommodation_id', 'destination_id', 'name, type, price_per_night, rating'],
    ['healthcare', 'healthcare_id', 'destination_id', 'name, type, contact_number'],
    ['tour_package', 'package_id', 'destination_id', 'name, duration_days, price, description'],
    ['booking', 'booking_id', 'user_id, package_id', 'booking_date, number_of_people, total_price, status'],
    ['review', 'review_id', 'user_id, destination_id', 'rating (1–5), comment, review_date'],
  ],
  [95, 100, 105, 151]
);

h2('5.3', 'Relationships and Constraints');
bull('Each attraction, accommodation, healthcare, and tour_package record belongs to exactly one destination (many-to-one via destination_id → destination.destination_id).');
bull('Each booking references one user and one tour package (user_id → users.user_id; package_id → tour_package.package_id).');
bull('Each review references one user and one destination (user_id → users.user_id; destination_id → destination.destination_id).');
bull('Passwords are bcrypt-hashed (salt factor 10) before INSERT — plain-text passwords are never stored.');
bull('booking_date uses DEFAULT NOW() so the timestamp is automatically set at INSERT time.');
bull('The booking.status column holds \'confirmed\' or \'cancelled\' — records are never deleted, preserving history.');

h2('5.4', 'Seed Data — Destinations');
table(
  ['ID', 'Destination', 'District', 'Best Season'],
  [
    [1, 'Gangtok',       'East Sikkim',  'March – June'],
    [2, 'Namchi',        'South Sikkim', 'October – April'],
    [3, 'Ravangla',      'South Sikkim', 'March – June'],
    [4, 'Pelling',       'West Sikkim',  'October – May'],
    [5, 'Yuksom',        'West Sikkim',  'October – May'],
    [6, 'North Sikkim',  'North Sikkim', 'May – June'],
    [7, 'Zuluk',         'East Sikkim',  'October – December'],
    [8, 'Singtam',       'East Sikkim',  'November – March'],
  ],
  [30, 115, 120, 186]
);

// ════════════════════════════════════════════════════════════════════════════
// 6. SYSTEM DESIGN
// ════════════════════════════════════════════════════════════════════════════
np();
h1('6', 'System Design');

h2('6.1', 'Three-Tier Architecture');
p('SikkimTrails follows a three-tier client-server architecture where the Presentation, Application, and Data tiers are clearly separated. The diagram below illustrates this:');

// ── Architecture diagram ──
{
  const ay = doc.y + 6;
  const bw = 138, bh = 52, gap = 22;
  const total = 3 * bw + 2 * gap;
  const sx = ML + (TW - total) / 2;
  box(sx,              ay, bw, bh, 'PRESENTATION TIER', 'React SPA\n(Vite, port 5000)',   '#DDEEFF');
  box(sx + bw + gap,   ay, bw, bh, 'APPLICATION TIER',  'Express.js API\n(port 3001)',    '#DDEEFF');
  box(sx+2*(bw+gap),   ay, bw, bh, 'DATA TIER',         'PostgreSQL\nDatabase',           '#D6EAD6');
  const mid = ay + bh / 2;
  arrow(sx + bw, mid - 5, sx + bw + gap, mid - 5);
  arrow(sx + bw + gap, mid + 5, sx + bw, mid + 5);
  arrow(sx + 2*bw + gap, mid - 5, sx + 2*bw + gap + gap, mid - 5);
  arrow(sx + 2*bw + 2*gap, mid + 5, sx + 2*bw + gap, mid + 5);
  // labels on arrows
  doc.font(ITL).fontSize(8).fillColor('#555');
  doc.text('HTTP /api/*', sx + bw + 2, mid - 16, { width: gap + 10 });
  doc.text('JSON', sx + bw + 8, mid + 8, { width: gap + 10 });
  doc.text('SQL', sx + 2*bw + gap + 4, mid - 16, { width: gap });
  doc.text('Results', sx + 2*bw + gap + 1, mid + 8, { width: gap + 14 });
  doc.fillColor('black');
  doc.y = ay + bh + 16;
}
figCaption('Figure 6.1: Three-tier architecture of SikkimTrails');

h2('6.2', 'Entity-Relationship (ER) Diagram');
p('The following ER diagram shows all eight entities and their relationships. Destination is the central entity connected to four dependent entities. Users connect to bookings and reviews:');

// ── ER Diagram ──
{
  const ery = doc.y + 6;
  const ew = 118, eh = 38;
  const ecx = ML + TW / 2;
  const destX = ecx - ew / 2, destY = ery + 95;

  // central: destination
  box(destX, destY, ew, eh, 'DESTINATION', 'PK: destination_id', '#D6EAD6');

  // 4 dependent entities around it
  const deps = [
    { label: 'ATTRACTION',    sub: 'PK: attraction_id',    dx: -155, dy: -100 },
    { label: 'ACCOMMODATION', sub: 'PK: accommodation_id', dx:  50,  dy: -100 },
    { label: 'HEALTHCARE',    sub: 'PK: healthcare_id',    dx: -155, dy:  60  },
    { label: 'TOUR PACKAGE',  sub: 'PK: package_id',       dx:  50,  dy:  60  },
  ];
  deps.forEach(e => {
    const ex = destX + e.dx, ey = destY + e.dy;
    box(ex, ey, ew, eh, e.label, e.sub, '#FFF3D6');
    const ex2 = ex + ew / 2, ey2 = ey + eh / 2;
    const dx2 = destX + ew / 2, dy2 = destY + eh / 2;
    doc.moveTo(ex2, ey2).lineTo(dx2, dy2).strokeColor('#555').lineWidth(0.9).stroke();
    doc.font(NRM).fontSize(7.5).fillColor('#333');
    doc.text('M : 1', (ex2 + dx2) / 2 - 10, (ey2 + dy2) / 2 - 8);
    doc.fillColor('black').strokeColor('black').lineWidth(0.5);
  });

  // users entity
  const usersX = ML, usersY = destY + 50;
  box(usersX, usersY, ew, eh, 'USERS', 'PK: user_id', '#D6EAD6');

  // booking
  const bookX = destX + 10, bookY = destY + 155;
  box(bookX, bookY, ew, eh, 'BOOKING', 'PK: booking_id', '#FFE0E0');
  doc.moveTo(bookX + ew/2, bookY).lineTo(destX + ew/2, destY + eh).strokeColor('#555').lineWidth(0.9).stroke();
  doc.moveTo(bookX, bookY + eh/2).lineTo(usersX + ew, usersY + eh/2).strokeColor('#555').lineWidth(0.9).stroke();
  doc.font(NRM).fontSize(7.5).fillColor('#333');
  doc.text('via pkg', bookX + ew/2 + 2, (bookY + destY + eh)/2 - 8);
  doc.fillColor('black').strokeColor('black').lineWidth(0.5);

  // review
  const revX = destX + ew + 20, revY = destY + 155;
  box(revX, revY, ew, eh, 'REVIEW', 'PK: review_id', '#FFE0E0');
  doc.moveTo(revX + ew/2, revY).lineTo(destX + ew/2, destY + eh).strokeColor('#555').lineWidth(0.9).stroke();
  doc.moveTo(revX, revY + eh/2).lineTo(usersX + ew, usersY + eh/2).strokeColor('#555').lineWidth(0.9).stroke();
  doc.fillColor('black').strokeColor('black').lineWidth(0.5);

  doc.y = destY + 220;
}
figCaption('Figure 6.2: Entity-Relationship diagram of the SikkimTrails database');

h2('6.3', 'Normalization');
p('The schema satisfies Third Normal Form (3NF):');
bull('1NF: All tables have a single-valued primary key and all attributes are atomic — no multi-valued or repeating groups in any column.');
bull('2NF: No composite primary keys are used, so partial functional dependencies cannot arise. Every non-key attribute is fully dependent on the whole primary key.');
bull('3NF: No transitive dependencies exist. District information is stored only in the destination table — attraction and accommodation tables reference destination_id via foreign key instead of storing district directly, eliminating the transitive path attraction → destination_id → district.');

// ════════════════════════════════════════════════════════════════════════════
// 7. BACKEND ARCHITECTURE AND API DESIGN
// ════════════════════════════════════════════════════════════════════════════
np();
h1('7', 'Backend Architecture and API Design');

h2('7.1', 'Technology and Connection');
p('The backend is implemented as a single Express.js application (server.js) running on port 3001. PostgreSQL is accessed through the pg Pool class, which maintains a pool of reusable connections to handle concurrent requests efficiently. The DATABASE_URL environment variable provides the connection string, keeping credentials out of source code. All SQL uses parameterized placeholders ($1, $2, …) to prevent SQL injection attacks.');

h2('7.2', 'API Endpoints');
table(
  ['Method', 'Endpoint', 'SQL Operation'],
  [
    ['POST', '/api/login',                   'SELECT WHERE email=$1; bcrypt.compare()'],
    ['POST', '/api/signup',                  'INSERT INTO users (name, email, password, role)'],
    ['GET',  '/api/destinations',            'SELECT with optional ILIKE/district/season filters'],
    ['GET',  '/api/destinations/:id',        '5 sub-queries: dest + attractions + accomm + health + pkgs'],
    ['GET',  '/api/packages',                'SELECT tour_package JOIN destination (price/days/search)'],
    ['GET',  '/api/packages/:id',            'SELECT package JOIN destination WHERE package_id=$1'],
    ['POST', '/api/bookings',                'INSERT INTO booking (user_id, pkg_id, n_people, total)'],
    ['GET',  '/api/bookings/user/:id',       'SELECT booking JOIN tour_package JOIN destination'],
    ['PUT',  '/api/bookings/:id/cancel',     "UPDATE booking SET status='cancelled'"],
    ['GET',  '/api/reviews/destination/:id', 'SELECT review JOIN users WHERE destination_id=$1'],
    ['GET',  '/api/reviews/user/:id',        'SELECT review JOIN destination WHERE user_id=$1'],
    ['POST', '/api/reviews',                 'INSERT INTO review (user_id, dest_id, rating, comment)'],
  ],
  [42, 170, 239]
);

h2('7.3', 'Key SQL Query Examples');
p('The destination detail endpoint runs five sequential queries and assembles one JSON object:');
doc.font('Courier').fontSize(9).fillColor('#111');
[
  'SELECT * FROM destination WHERE destination_id = $1',
  'SELECT * FROM attraction    WHERE destination_id = $1',
  'SELECT * FROM accommodation WHERE destination_id = $1',
  'SELECT * FROM healthcare    WHERE destination_id = $1',
  'SELECT * FROM tour_package  WHERE destination_id = $1',
].forEach(l => { doc.text(l, ML + 16, doc.y, { width: TW - 16 }); doc.moveDown(0.2); });
doc.font(NRM).fontSize(12).fillColor('black').moveDown(0.4);

p('The destination listing endpoint applies three optional filters simultaneously:');
doc.font('Courier').fontSize(9).fillColor('#111');
[
  "SELECT * FROM destination",
  "  WHERE ($1::text IS NULL OR name        ILIKE '%' || $1 || '%')",
  "  AND   ($2::text IS NULL OR district     = $2)",
  "  AND   ($3::text IS NULL OR best_season ILIKE '%' || $3 || '%')",
  "  ORDER BY name ASC",
].forEach(l => { doc.text(l, ML + 16, doc.y, { width: TW - 16 }); doc.moveDown(0.2); });
doc.font(NRM).fontSize(12).fillColor('black').moveDown(0.5);

h2('7.4', 'Authentication');
p('User authentication uses bcryptjs. During signup, bcrypt.hash(password, 10) is called before INSERT so the plain-text password is never written to the database. During login, bcrypt.compare() verifies the submitted password against the stored hash. Role-based access (user vs. admin) is stored in users.role and checked server-side before admin operations are permitted.');

// ════════════════════════════════════════════════════════════════════════════
// 8. FRONTEND IMPLEMENTATION
// ════════════════════════════════════════════════════════════════════════════
np();
h1('8', 'Frontend Implementation');

h2('8.1', 'Technology and Structure');
p('The frontend is a React single-page application (SPA) built with Vite running on port 5000. Vite is configured to proxy all /api/* requests to the Express backend on port 3001, so the browser connects only to Vite and never directly to the database. Tailwind CSS v3 handles styling and Framer Motion handles animations. The application structure is organized as follows:');
bull('src/services/api.js — Centralized API service layer. All page components import from this module, ensuring consistent URL handling and error management across the application.');
bull('src/config/images.js — Developer-updatable configuration that maps destination IDs to real Sikkim photograph URLs (sourced from Wikimedia Commons). This fully decouples visual assets from the database.');
bull('src/contexts/AuthContext.jsx — React context providing login state, current user object, login(), and logout() to all components. Auth state persists in localStorage across page refreshes.');
bull('src/pages/ — Eight page components, each using useEffect to fetch data on mount and useState to manage loading, error, and data states.');

h2('8.2', 'Pages and Their Data Sources');
table(
  ['Page', 'Route', 'API Calls'],
  [
    ['Landing Page',      '/',                'GET /api/destinations, GET /api/packages'],
    ['Destinations List', '/destinations',    'GET /api/destinations (search + district filters)'],
    ['Packages List',     '/packages',        'GET /api/packages (search + price filters)'],
    ['Destination Detail','/destinations/:id','GET /api/destinations/:id (all 6 tabs in one call)'],
    ['Booking Page',      '/book/:packageId', 'GET /api/packages/:id then POST /api/bookings'],
    ['User Dashboard',    '/dashboard',       'GET /api/bookings/user/:id + /api/reviews/user/:id'],
    ['Review Page',       '/review/:destId',  'GET /api/reviews/destination/:id + POST /api/reviews'],
    ['Login / Signup',    '/login, /signup',  'POST /api/login, POST /api/signup'],
  ],
  [105, 120, 226]
);

h2('8.3', 'Destination Detail Page (6-Tab Structure)');
p('The destination detail page fetches the complete destination object from a single API call and renders it across six tabs, with no additional network requests on tab switching:');
bull('Overview — Description, best season, and key facts about the destination.');
bull('Attractions — All attractions with type and entry fee from the attraction table.');
bull('Stay — All accommodation options with type, price per night, and star rating.');
bull('Healthcare — Nearby healthcare facilities with contact numbers from the healthcare table.');
bull('Packages — Available tour packages with duration and price per person.');
bull('Reviews — All user reviews with star ratings and reviewer names (JOIN with users table).');

// ════════════════════════════════════════════════════════════════════════════
// 9. APPLICATION WORKFLOW
// ════════════════════════════════════════════════════════════════════════════
np();
h1('9', 'Application Workflow');

h2('9.1', 'Booking Workflow');
p('The booking workflow is a three-step guided process demonstrating a complete transactional write operation to the database:');

// Booking flow diagram
{
  const fy = doc.y + 8;
  const bw = 112, bh = 50, gap = 18;
  const total = 4*bw + 3*gap;
  const sx = ML + (TW - total) / 2;
  const steps = [
    ['Step 1', 'View Package\nDetails'],
    ['Step 2', 'Enter No. of\nTravellers'],
    ['Step 3', 'Confirm &\nSubmit'],
    ['Database', 'INSERT INTO\nbooking'],
  ];
  steps.forEach((s, i) => {
    box(sx + i*(bw+gap), fy, bw, bh, s[0], s[1], i === 3 ? '#D6EAD6' : '#EBF4FF');
    if (i < 3) arrow(sx + i*(bw+gap) + bw, fy + bh/2, sx + (i+1)*(bw+gap), fy + bh/2);
  });
  doc.y = fy + bh + 14;
}
figCaption('Figure 9.1: Three-step booking workflow');

p('Step 1 fetches the package details and displays the package name, destination, duration, and price per person. Step 2 collects the number of travellers and dynamically computes total price (price_per_person × number_of_people) entirely in the frontend. Step 3 displays a confirmation summary and on user confirmation sends POST /api/bookings which executes INSERT INTO booking. The new booking appears immediately on the user\'s dashboard.');

h2('9.2', 'Booking Cancellation');
p('From the dashboard, any confirmed booking can be cancelled. Cancellation sends PUT /api/bookings/:id/cancel, which executes UPDATE booking SET status = \'cancelled\'. The record is retained in the database — only the status changes — preserving the booking history for administrative review.');

h2('9.3', 'Review Submission Workflow');

// Review flow diagram
{
  const fy = doc.y + 8;
  const bw = 112, bh = 50, gap = 18;
  const total = 4*bw + 3*gap;
  const sx = ML + (TW - total) / 2;
  const steps = [
    ['Visit Dest.', 'Destination\nDetail Page'],
    ['Reviews Tab', 'Auth required\nto write review'],
    ['Submit Form', 'Star rating +\nComment text'],
    ['Database', 'INSERT INTO\nreview'],
  ];
  steps.forEach((s, i) => {
    box(sx + i*(bw+gap), fy, bw, bh, s[0], s[1], i === 3 ? '#D6EAD6' : '#FFF3D6');
    if (i < 3) arrow(sx + i*(bw+gap) + bw, fy + bh/2, sx + (i+1)*(bw+gap), fy + bh/2);
  });
  doc.y = fy + bh + 14;
}
figCaption('Figure 9.2: Review submission workflow');

p('Authenticated users can submit reviews for any destination. The form accepts a 1–5 star rating and a textual comment. On submission, POST /api/reviews inserts the review into the database, and the destination\'s Reviews tab immediately shows the new entry with the reviewer\'s name obtained via JOIN with the users table.');

h2('9.4', 'User Dashboard');
p('The user dashboard aggregates data from two separate API calls — bookings (JOINing booking → tour_package → destination) and reviews (JOINing review → destination) — both filtered to the logged-in user\'s user_id stored in the auth context. The dashboard displays booking status (confirmed/cancelled), destination names, package details, and review ratings in a unified personal view.');

// ════════════════════════════════════════════════════════════════════════════
// 10. RESULTS AND DISCUSSION
// ════════════════════════════════════════════════════════════════════════════
np();
h1('10', 'Results and Discussion');

h2('10.1', 'Database Implementation Results');
p('The eight-table schema was successfully created in PostgreSQL with all primary keys, foreign keys, data types, and constraints in place. The setup script creates tables in correct dependency order — destination first, then tables that reference it, and finally booking and review which reference both users and other tables. All foreign key constraints were verified — attempting to insert an attraction with a non-existent destination_id correctly raises a constraint violation, confirming that referential integrity is enforced at the database level.');

h2('10.2', 'API Functionality');
p('All twelve API endpoints were implemented and tested. The destination detail endpoint, which executes five sequential SQL queries and assembles a nested JSON response, returns complete data for all eight destinations. The search and filtering endpoints correctly apply ILIKE conditions and return only matching records. The booking and review POST endpoints correctly insert records and the cancellation PUT endpoint correctly updates the status field without deleting any records.');

h2('10.3', 'Frontend Integration');
p('The React frontend successfully renders live data from all API endpoints across all pages. The landing page displays real destination and package cards with rotating hero images of actual Sikkim landmarks (Kanchenjunga sunrise, Gurudongmar Lake, Yumthang Valley). The destination detail page loads and switches between all six tabs. The booking flow calculates totals correctly and the dashboard reflects newly created bookings and reviews immediately after submission.');

h2('10.4', 'Normalization Verification');
p('The schema was verified against all three normal forms. No update anomalies exist — changing a destination\'s district requires updating only one row in the destination table. No insertion anomalies exist — a new accommodation can be inserted for any destination without affecting any other table. No deletion anomalies — removing a tour package does not delete the destination it belonged to. These properties confirm the schema correctly achieves 3NF.');

h2('10.5', 'Overall Discussion');
p('The SikkimTrails system demonstrates that a well-designed normalized relational database, accessed through parameterized SQL queries via a RESTful API, can serve as the complete data layer for a modern, interactive web application. Every feature — search filters, booking flows, review systems, cancellations — maps directly to SQL operations, making the system a comprehensive practical demonstration of all core DBMS concepts covered in the course.');

// ════════════════════════════════════════════════════════════════════════════
// 11. CONCLUSION
// ════════════════════════════════════════════════════════════════════════════
np();
h1('11', 'Conclusion');
p('This project successfully developed SikkimTrails — a full-stack Tourism Management System for Sikkim — as a comprehensive demonstration of Database Management Systems concepts in a real-world web application context. The project covered all major stages of DBMS application development: requirements analysis, entity-relationship modelling, relational schema design, normalization to 3NF, SQL implementation in PostgreSQL, RESTful API development with complex JOIN queries, and full-stack frontend integration with React.');
p('An eight-table normalized schema was designed and implemented with appropriate constraints. Twelve RESTful API endpoints were developed, each executing parameterized SQL operations including multi-table JOINs, conditional filtering, INSERT, and UPDATE operations. A fully dynamic React frontend was built where every page is powered by live database data — no hardcoded or mocked content exists anywhere in the system.');
p('The results confirm that relational database design principles — normalization, referential integrity, and parameterized queries — produce systems that are maintainable, free of data anomalies, and secure against injection attacks. SikkimTrails demonstrates practically that the concepts studied in this DBMS course are not merely academic but form the backbone of real, production-grade software.');

// ════════════════════════════════════════════════════════════════════════════
// 12. FUTURE SCOPE
// ════════════════════════════════════════════════════════════════════════════
h1('12', 'Future Scope');

h2('12.1', 'Online Payment Integration');
p('The current booking system records confirmed bookings in the database but does not process real payments. A future version could integrate a payment gateway such as Razorpay or Stripe, with a payments table linked to bookings storing transaction IDs and payment status, transforming the system into a production-ready booking platform.');

h2('12.2', 'Advanced Full-Text Search');
p('The current search uses ILIKE for partial matching. PostgreSQL\'s built-in full-text search capabilities — tsvector, tsquery, and GIN indexes — could be used in a future version to enable ranked, relevance-based search across all destination descriptions, attraction names, and package details, significantly improving the search experience.');

h2('12.3', 'Dynamic Image Management');
p('Currently, destination images are configured through a static JavaScript file. A future version could store image URLs in a dedicated database table and allow administrators to upload images through the admin panel — storing files in cloud object storage and recording their URLs in the database, making the image system fully data-driven.');

h2('12.4', 'Analytics Dashboard');
p('PostgreSQL aggregate functions (GROUP BY, COUNT, SUM, AVG) could power an admin analytics dashboard showing insights such as the most booked destinations by season, average review ratings per district, monthly booking revenue trends, and package popularity rankings — demonstrating advanced SQL capabilities including window functions and grouped aggregations.');

h2('12.5', 'Reason for Current Scope');
p('Payment processing, advanced search indexing, and image upload management were not included in the current project because the primary focus was to first build a stable, complete DBMS demonstration covering all core concepts: normalization, SQL, JOINs, constraints, and full-stack integration. These features have been identified as important future enhancements once the foundational database architecture is proven solid.');

// ════════════════════════════════════════════════════════════════════════════
// 13. REFERENCES
// ════════════════════════════════════════════════════════════════════════════
np();
h1('13', 'References');

const refs = [
  'Buhalis, D., and Law, R. (2008). Progress in information technology and tourism management: 20 years on and 10 years after the Internet. Tourism Management, 29(4), 609–623.',
  'Sheldon, P. J. (1997). Tourism Information Technology. CAB International, Wallingford, UK.',
  'Sigala, M. (2003). The information and communication technologies productivity impact on the UK hotel sector. International Journal of Operations & Production Management, 23(10), 1224–1245.',
  'Elmasri, R., and Navathe, S. B. (2016). Fundamentals of Database Systems (7th ed.). Pearson Education.',
  'Silberschatz, A., Korth, H. F., and Sudarshan, S. (2019). Database System Concepts (7th ed.). McGraw-Hill Education.',
  'Fielding, R. T. (2000). Architectural Styles and the Design of Network-based Software Architectures. Ph.D. Dissertation, University of California, Irvine.',
  'Groenke, M., and Singh, A. (2020). Full-stack JavaScript with PERN for data-intensive web applications. Journal of Internet Technology and Secured Transactions, 9(1), 34–41.',
  'Codd, E. J. (1970). A relational model of data for large shared data banks. Communications of the ACM, 13(6), 377–387.',
  'Momjian, B. (2001). PostgreSQL: Introduction and Concepts. Addison-Wesley.',
  'node-postgres (pg) Documentation. (2024). Retrieved from https://node-postgres.com/',
  'React Documentation. (2024). Retrieved from https://react.dev/',
  'Vite Build Tool Documentation. (2024). Retrieved from https://vitejs.dev/',
  'Express.js Documentation. (2024). Retrieved from https://expressjs.com/',
  'PostgreSQL Official Documentation. (2024). Retrieved from https://www.postgresql.org/docs/',
];

refs.forEach((r, i) => {
  doc.font(NRM).fontSize(11).fillColor('black');
  doc.text((i + 1) + '. ' + r, ML, doc.y, { width: TW, align: 'justify', lineGap: 3 });
  doc.moveDown(0.5);
});

// ── done ──
doc.end();
out.on('finish', () => console.log('Done: SikkimTrails_Project_Report.pdf'));
out.on('error', e => { console.error(e); process.exit(1); });
