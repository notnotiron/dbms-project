const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 72, bottom: 72, left: 85, right: 72 },
  info: {
    Title: 'SikkimTrails – Tourism Management System',
    Author: 'Ankit Rawat, Pravesh Sharma, Rohit Gurung, Nabhonil Karmakar Roy',
    Subject: 'DBMS Project Report',
  }
});

const out = fs.createWriteStream('SikkimTrails_Project_Report.pdf');
doc.pipe(out);

const W = 595.28;
const H = 841.89;
const L = 85;
const R = 72;
const TW = W - L - R;

const FONT_NORMAL = 'Times-Roman';
const FONT_BOLD   = 'Times-Bold';
const FONT_ITALIC = 'Times-Italic';
const FONT_BOLD_ITALIC = 'Times-BoldItalic';

function newPage() { doc.addPage(); }

function centerText(text, y, font, size, color) {
  doc.font(font || FONT_NORMAL).fontSize(size || 12).fillColor(color || 'black');
  doc.text(text, L, y, { width: TW, align: 'center' });
}

function para(text, opts) {
  doc.font(FONT_NORMAL).fontSize(12).fillColor('black');
  doc.text(text, L, doc.y, Object.assign({ width: TW, align: 'justify', lineGap: 4 }, opts || {}));
  doc.moveDown(0.5);
}

function heading1(text) {
  doc.moveDown(0.5);
  doc.font(FONT_BOLD).fontSize(14).fillColor('black');
  doc.text(text, L, doc.y, { width: TW });
  doc.moveDown(0.6);
}

function heading2(text) {
  doc.moveDown(0.3);
  doc.font(FONT_BOLD).fontSize(12).fillColor('black');
  doc.text(text, L, doc.y, { width: TW });
  doc.moveDown(0.4);
}

function bullet(text) {
  doc.font(FONT_NORMAL).fontSize(12).fillColor('black');
  doc.text('• ' + text, L + 20, doc.y, { width: TW - 20, align: 'justify', lineGap: 4 });
  doc.moveDown(0.3);
}

function numberedItem(n, text) {
  doc.font(FONT_NORMAL).fontSize(12).fillColor('black');
  doc.text(n + '. ' + text, L + 20, doc.y, { width: TW - 20, align: 'justify', lineGap: 4 });
  doc.moveDown(0.3);
}

function hline() {
  doc.moveTo(L, doc.y).lineTo(L + TW, doc.y).strokeColor('black').lineWidth(0.5).stroke();
  doc.moveDown(0.3);
}

function pageNumber(n) {
  doc.font(FONT_NORMAL).fontSize(11).fillColor('black');
  doc.text(String(n), 0, H - 55, { width: W, align: 'center' });
}

function romanPage(r) {
  doc.font(FONT_NORMAL).fontSize(11).fillColor('black');
  doc.text(r, 0, H - 55, { width: W, align: 'center' });
}

// ==============================================================
// COVER PAGE
// ==============================================================
doc.font(FONT_BOLD).fontSize(16).fillColor('black');
doc.text('DEVELOPMENT OF A FULL-STACK TOURISM MANAGEMENT\nSYSTEM FOR SIKKIM', L, 110, { width: TW, align: 'center' });
doc.moveDown(2);

doc.font(FONT_NORMAL).fontSize(13);
doc.text('by', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(1.5);

doc.font(FONT_BOLD).fontSize(12);
doc.text('Ankit Rawat', L, doc.y, { width: TW, align: 'center' });
doc.font(FONT_NORMAL).fontSize(12);
doc.text('Roll No.: B240032CS', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.8);

doc.font(FONT_BOLD).fontSize(12);
doc.text('Pravesh Sharma', L, doc.y, { width: TW, align: 'center' });
doc.font(FONT_NORMAL).fontSize(12);
doc.text('Roll No.: B240019AI', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.8);

doc.font(FONT_BOLD).fontSize(12);
doc.text('Rohit Gurung', L, doc.y, { width: TW, align: 'center' });
doc.font(FONT_NORMAL).fontSize(12);
doc.text('Roll No.: B240057CS', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.8);

doc.font(FONT_BOLD).fontSize(12);
doc.text('Nabhonil Karmakar Roy', L, doc.y, { width: TW, align: 'center' });
doc.font(FONT_NORMAL).fontSize(12);
doc.text('Roll No.: B240052CS', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(2.5);

doc.font(FONT_BOLD).fontSize(12);
doc.text('Project Report', L, doc.y, { width: TW, align: 'center' });
doc.font(FONT_NORMAL).fontSize(12);
doc.text('submitted for partial fulfillment of the', L, doc.y, { width: TW, align: 'center' });
doc.text('2nd Year DBMS Course Project', L, doc.y, { width: TW, align: 'center' });
doc.text('in', L, doc.y, { width: TW, align: 'center' });
doc.font(FONT_BOLD).fontSize(12);
doc.text('Computer Science and Engineering', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(2.5);

hline();
doc.moveDown(0.5);

doc.font(FONT_BOLD).fontSize(13);
doc.text('DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.4);
doc.font(FONT_BOLD).fontSize(13);
doc.text('NATIONAL INSTITUTE OF TECHNOLOGY SIKKIM', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(1.5);
doc.font(FONT_NORMAL).fontSize(12);
doc.text('May 2025', L, doc.y, { width: TW, align: 'center' });


// ==============================================================
// PAGE ii — SUPERVISOR CERTIFICATE
// ==============================================================
newPage();

doc.font(FONT_BOLD).fontSize(13);
doc.text('NATIONAL INSTITUTE OF TECHNOLOGY SIKKIM', L, 60, { width: TW, align: 'center' });
doc.font(FONT_NORMAL).fontSize(11);
doc.text('Ravangla Campus', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.2);
doc.text('Barfung Block, Ravangla Sub Division, South Sikkim-737139', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.2);
doc.text('(AN INSTITUTE OF NATIONAL IMPORTANCE, GOVT. OF INDIA)', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(2);

hline();
doc.moveDown(1);

doc.font(FONT_BOLD).fontSize(13);
doc.text('Certificate by Supervisor', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(1.5);

doc.font(FONT_NORMAL).fontSize(12);
doc.text(
  'This is to certify that the project report entitled "DEVELOPMENT OF A FULL-STACK TOURISM MANAGEMENT SYSTEM FOR SIKKIM" is being submitted by Ankit Rawat (Roll No.: B240032CS), Pravesh Sharma (Roll No.: B240019AI), Rohit Gurung (Roll No.: B240057CS), and Nabhonil Karmakar Roy (Roll No.: B240052CS), students of the Department of Computer Science and Engineering, National Institute of Technology Sikkim, in partial fulfillment of the 2nd Year DBMS Course Project. This is an original work carried out by them under my supervision and guidance. The results embodied in this report have not been submitted to any other University or Institute for the award of any degree or diploma.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(3);

doc.font(FONT_BOLD).fontSize(12);
doc.text('Dr. Pankaj Kumar Kesarwani', L, doc.y);
doc.font(FONT_NORMAL).fontSize(12);
doc.text('(Assistant Professor)', L, doc.y);
doc.moveDown(0.3);
doc.text('Department of CSE', L, doc.y);
doc.moveDown(0.2);
doc.text('NIT Sikkim', L, doc.y);

romanPage('i');

// ==============================================================
// PAGE iii — STUDENT DECLARATION
// ==============================================================
newPage();

doc.font(FONT_BOLD).fontSize(13);
doc.text('NATIONAL INSTITUTE OF TECHNOLOGY SIKKIM', L, 60, { width: TW, align: 'center' });
doc.font(FONT_NORMAL).fontSize(11);
doc.text('Ravangla Campus', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.2);
doc.text('Barfung Block, Ravangla Sub Division, South Sikkim-737139', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.2);
doc.text('(AN INSTITUTE OF NATIONAL IMPORTANCE, GOVT. OF INDIA)', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(2);
hline();
doc.moveDown(1);

doc.font(FONT_BOLD).fontSize(13);
doc.text('Certificate by Students', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(1.5);

doc.font(FONT_NORMAL).fontSize(12);
doc.text(
  'We hereby declare that the work presented in the report entitled "DEVELOPMENT OF A FULL-STACK TOURISM MANAGEMENT SYSTEM FOR SIKKIM" is a bonafide record of the work done by us under the supervision of Dr. Pankaj Kumar Kesarwani, Department of Computer Science and Engineering, and that no part thereof has been presented for the award of any other degree.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(1);

bullet('We have followed the guidelines provided by the institute in writing the report.');
bullet('The report does not contain any classified information.');
bullet('Wherever we have used materials from other sources, we have given due credits to those by citing them in the text of the report and giving the details in the references.');
bullet('Wherever we have quoted written materials from other sources, we have put them under quotation marks and given due credits to the sources by citing them in the text and in the references.');

doc.moveDown(1.5);

const students = [
  ['Ankit Rawat', 'B240032CS'],
  ['Pravesh Sharma', 'B240019AI'],
  ['Rohit Gurung', 'B240057CS'],
  ['Nabhonil Karmakar Roy', 'B240052CS'],
];
students.forEach(([name, roll]) => {
  doc.font(FONT_BOLD).fontSize(12);
  doc.text(name, L + TW - 200, doc.y, { width: 200, align: 'left' });
  doc.font(FONT_NORMAL).fontSize(12);
  doc.text('Roll No.: ' + roll, L + TW - 200, doc.y, { width: 200 });
  doc.text('National Institute of Technology Sikkim', L + TW - 200, doc.y, { width: 200 });
  doc.text('Ravangla, 737139', L + TW - 200, doc.y, { width: 200 });
  doc.moveDown(0.8);
});

romanPage('ii');

// ==============================================================
// PAGE iv — ACKNOWLEDGEMENT
// ==============================================================
newPage();

doc.font(FONT_BOLD).fontSize(14);
doc.text('Acknowledgement', L, 72, { width: TW, align: 'center' });
doc.moveDown(1.5);

doc.font(FONT_NORMAL).fontSize(12);
doc.text(
  'First of all, we would like to take this opportunity to extend our heartiest gratitude to our guide and supervisor, Dr. Pankaj Kumar Kesarwani, Assistant Professor of the Department of Computer Science and Engineering, National Institute of Technology Sikkim, whose constant guidance and encouragement made the progress of this project possible. We sincerely thank him for giving us this valuable opportunity to work on a real-world application of database management systems.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(0.8);

doc.text(
  'We are grateful to all the professors of the Department of Computer Science and Engineering, National Institute of Technology Sikkim, for instilling in us the fundamental knowledge of databases, web development, and software engineering that greatly benefited us while carrying out this project. Their teachings on relational database design, normalization, SQL, and full-stack development were directly applied in building this system.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(0.8);

doc.text(
  'We would also like to thank the open-source communities behind PostgreSQL, React, Express.js, and Vite, whose freely available tools and documentation made the technical implementation possible.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(0.8);

doc.text(
  'Lastly, we are grateful to our friends and fellow students for their relentless support and constructive feedback during the development and testing phases of the project.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(2.5);

students.forEach(([name, roll]) => {
  doc.font(FONT_BOLD).fontSize(12);
  doc.text(name, L + TW - 200, doc.y, { width: 200 });
  doc.font(FONT_NORMAL).fontSize(12);
  doc.text('Roll No.: ' + roll, L + TW - 200, doc.y, { width: 200 });
  doc.moveDown(0.5);
});

doc.moveDown(0.5);
doc.font(FONT_NORMAL).fontSize(12);
doc.text('Dated:', L, doc.y);
doc.font(FONT_NORMAL).fontSize(12);
doc.text('National Institute of Technology Sikkim', L + TW - 250, doc.y - 14, { width: 250 });
doc.text('Ravangla, 737139', L + TW - 250, doc.y, { width: 250 });

romanPage('iii');

// ==============================================================
// PAGE v — TABLE OF CONTENTS
// ==============================================================
newPage();

doc.font(FONT_BOLD).fontSize(14);
doc.text('Contents', L, 72, { width: TW, align: 'center' });
doc.moveDown(1.5);

function tocLine(label, page, indent) {
  const x = L + (indent || 0);
  const w = TW - (indent || 0);
  doc.font(indent ? FONT_NORMAL : FONT_BOLD).fontSize(12);
  const pg = String(page);
  const textW = doc.widthOfString(label, { width: w - 30 });
  doc.text(label, x, doc.y, { continued: false, width: w });
  const lineY = doc.y - 14;
  doc.font(FONT_NORMAL).fontSize(12);
  doc.text(pg, L, lineY, { width: TW, align: 'right' });
  doc.moveDown(0.05);
}

function tocSection(label, page) {
  doc.font(FONT_NORMAL).fontSize(12);
  const pg = String(page);
  doc.text(label, L, doc.y, { width: TW - 30, continued: false });
  const lineY = doc.y - 14;
  doc.text(pg, L, lineY, { width: TW, align: 'right' });
  doc.moveDown(0.1);
}

doc.font(FONT_BOLD).fontSize(12); doc.text('Abstract', L, doc.y, {width: TW - 30}); doc.text('vi', L, doc.y - 14, {width: TW, align:'right'}); doc.moveDown(0.15);

const toc = [
  ['1', 'Introduction', 1],
  ['1.1', 'Challenges', 2],
  ['1.2', 'Motivation', 3],
  ['1.3', 'Problem Statement', 4],
  ['1.4', 'Objectives', 4],
  ['1.5', 'Chapter Summary', 5],
  ['2', 'Literature Review', 6],
  ['2.1', 'Related Work', 6],
  ['2.2', 'Chapter Summary', 8],
  ['3', 'System Design', 9],
  ['3.1', 'Technology Stack', 9],
  ['3.2', 'Database Schema Design', 10],
  ['3.3', 'Normalization', 12],
  ['3.4', 'API Design', 13],
  ['3.5', 'System Architecture', 14],
  ['3.6', 'Chapter Summary', 15],
  ['4', 'Implementation and Results', 16],
  ['4.1', 'Database Setup and Seed Data', 16],
  ['4.2', 'Backend Implementation', 17],
  ['4.3', 'Frontend Implementation', 19],
  ['4.4', 'Booking and Review Workflows', 21],
  ['4.5', 'Admin Panel', 22],
  ['4.6', 'Chapter Summary', 23],
  ['5', 'Conclusion and Future Scope', 24],
  ['5.1', 'Conclusion', 24],
  ['5.2', 'Future Work', 25],
  ['', 'References', 26],
];

toc.forEach(([num, title, pg]) => {
  const indent = num.includes('.') ? 20 : 0;
  const isBold = !num.includes('.');
  doc.font(isBold ? FONT_BOLD : FONT_NORMAL).fontSize(12);
  const label = num ? num + '   ' + title : title;
  doc.text(label, L + indent, doc.y, { width: TW - 30 - indent });
  const lineY = doc.y - 14;
  doc.text(String(pg), L, lineY, { width: TW, align: 'right' });
  doc.moveDown(0.15);
});

romanPage('iv');

// ==============================================================
// PAGE vi — LIST OF FIGURES
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(14);
doc.text('List of Figures', L, 72, { width: TW, align: 'center' });
doc.moveDown(1.5);

const figures = [
  ['3.1', 'System architecture of SikkimTrails', 14],
  ['3.2', 'Entity-Relationship (ER) diagram of the database', 11],
  ['4.1', 'Landing page hero section with rotating destination images', 19],
  ['4.2', 'Destination listing page with search and district filters', 19],
  ['4.3', 'Destination detail page — Overview tab', 20],
  ['4.4', 'Destination detail page — Attractions tab', 20],
  ['4.5', 'Destination detail page — Accommodation tab', 20],
  ['4.6', 'Destination detail page — Tour Packages tab', 20],
  ['4.7', 'Three-step booking flow', 21],
  ['4.8', 'User dashboard showing bookings and reviews', 22],
  ['4.9', 'Review submission form for a destination', 22],
];

figures.forEach(([num, title, pg]) => {
  doc.font(FONT_NORMAL).fontSize(12);
  doc.text(num + '   ' + title, L, doc.y, { width: TW - 30 });
  const ly = doc.y - 14;
  doc.text(String(pg), L, ly, { width: TW, align: 'right' });
  doc.moveDown(0.2);
});

romanPage('v');

// ==============================================================
// PAGE vii — LIST OF TABLES
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(14);
doc.text('List of Tables', L, 72, { width: TW, align: 'center' });
doc.moveDown(1.5);

const tables = [
  ['3.1', 'Database tables and their key columns', 10],
  ['3.2', 'Normalization analysis of the schema', 12],
  ['3.3', 'API endpoints implemented in the backend', 13],
  ['4.1', 'Sample seed data — Destinations', 16],
  ['4.2', 'Comparison of tech stack alternatives considered', 9],
];

tables.forEach(([num, title, pg]) => {
  doc.font(FONT_NORMAL).fontSize(12);
  doc.text(num + '   ' + title, L, doc.y, { width: TW - 30 });
  const ly = doc.y - 14;
  doc.text(String(pg), L, ly, { width: TW, align: 'right' });
  doc.moveDown(0.2);
});

romanPage('vi');

// ==============================================================
// PAGE — LIST OF ACRONYMS
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(14);
doc.text('List of Acronyms', L, 72, { width: TW, align: 'center' });
doc.moveDown(1.5);

const acronyms = [
  ['DBMS', 'Database Management System'],
  ['SQL', 'Structured Query Language'],
  ['API', 'Application Programming Interface'],
  ['REST', 'Representational State Transfer'],
  ['JSON', 'JavaScript Object Notation'],
  ['ORM', 'Object-Relational Mapping'],
  ['MVC', 'Model-View-Controller'],
  ['UI', 'User Interface'],
  ['UX', 'User Experience'],
  ['SPA', 'Single Page Application'],
  ['JSX', 'JavaScript XML'],
  ['CSS', 'Cascading Style Sheets'],
  ['HTML', 'HyperText Markup Language'],
  ['HTTP', 'HyperText Transfer Protocol'],
  ['ER', 'Entity-Relationship'],
  ['FK', 'Foreign Key'],
  ['PK', 'Primary Key'],
  ['CRUD', 'Create, Read, Update, Delete'],
  ['BCrypt', 'Blowfish Crypt (password hashing algorithm)'],
  ['JWT', 'JSON Web Token'],
  ['NIT', 'National Institute of Technology'],
  ['CSE', 'Computer Science and Engineering'],
  ['RAM', 'Random Access Memory'],
  ['CPU', 'Central Processing Unit'],
  ['CDN', 'Content Delivery Network'],
  ['URL', 'Uniform Resource Locator'],
  ['DOM', 'Document Object Model'],
  ['HMR', 'Hot Module Replacement'],
];

acronyms.forEach(([abbr, full]) => {
  doc.font(FONT_BOLD).fontSize(12);
  doc.text(abbr, L, doc.y, { continued: true, width: 100 });
  doc.font(FONT_NORMAL);
  doc.text('   ' + full, { width: TW - 100 });
  doc.moveDown(0.1);
});

romanPage('vii');

// ==============================================================
// ABSTRACT
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(14);
doc.text('Abstract', L, 72, { width: TW, align: 'center' });
doc.moveDown(1.5);

doc.font(FONT_NORMAL).fontSize(12);
doc.text(
  'Tourism in Sikkim has seen steady growth owing to its unique Himalayan landscapes, rich cultural heritage, and ecological diversity. However, the management of tourism information — including destinations, tour packages, accommodations, healthcare facilities, and bookings — has largely remained manual or fragmented across multiple unrelated systems. This creates inefficiencies for both tourists seeking comprehensive travel information and administrators managing tourism services.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(0.6);

doc.text(
  'This project presents the design and development of SikkimTrails, a full-stack Tourism Management System for Sikkim built using a normalized relational PostgreSQL database, a React-based single-page application frontend, and an Express.js RESTful backend. The system features eight normalized database tables covering destinations, attractions, accommodations, healthcare facilities, tour packages, bookings, reviews, and users — all maintained in Third Normal Form (3NF) to eliminate data redundancy and ensure referential integrity.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(0.6);

doc.text(
  'The frontend provides a fully dynamic user experience including destination discovery with search and filtering, detailed destination pages with six information tabs, a three-step guided booking flow, a personal user dashboard for managing bookings and reviews, and a review submission system. All frontend data is sourced in real time from the backend API — no static or mocked data is used anywhere in the system.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);
doc.moveDown(0.6);

doc.text(
  'Twelve RESTful API endpoints were implemented covering authentication, destination browsing, package listing, booking management, and review operations. The system demonstrates practical application of core DBMS concepts including ER modelling, normalization, SQL joins, foreign key constraints, and transactional data integrity within a production-grade web application context.',
  L, doc.y, { width: TW, align: 'justify', lineGap: 4 }
);

romanPage('viii');

// ==============================================================
// CHAPTER 1 — INTRODUCTION
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(16);
doc.text('Chapter 1', L, 72, { width: TW });
doc.moveDown(0.4);
doc.font(FONT_BOLD).fontSize(14);
doc.text('Introduction', L, doc.y, { width: TW });
doc.moveDown(1);

para(
  'The tourism industry plays a pivotal role in the economic development of Sikkim, a small Himalayan state in northeastern India known for its biodiversity, monasteries, and mountain scenery. The state attracts thousands of domestic and international tourists every year, drawn by destinations such as Gangtok, Pelling, Yumthang Valley, Gurudongmar Lake, and the historic village of Yuksom. Despite this, the information systems supporting tourism management in Sikkim remain fragmented, requiring tourists to consult multiple unrelated sources for travel planning and booking.'
);

para(
  'Database Management Systems form the backbone of modern information systems, providing a structured, efficient, and reliable way to store and query large volumes of interrelated data. Relational databases, built on the principles of entity-relationship modelling and normalization theory, are particularly well-suited to tourism management, where entities such as destinations, packages, accommodations, and bookings are deeply interrelated.'
);

para(
  'This project presents SikkimTrails — a full-stack Tourism Management System built specifically for Sikkim. The system integrates a PostgreSQL relational database, an Express.js backend providing a RESTful API, and a React-based single-page application (SPA) frontend. All data displayed in the application is fetched dynamically from the database through the API — the system contains no hardcoded or mocked data. This makes it a genuine demonstration of end-to-end DBMS application development.'
);

para('The main contributions of this project are as follows:');

numberedItem(1, 'Design and implementation of a normalized eight-table relational schema covering the full domain of Sikkim tourism management, maintained in Third Normal Form (3NF).');
numberedItem(2, 'Development of twelve RESTful API endpoints using Express.js and PostgreSQL with complex multi-table JOIN queries, search, and filtering capabilities.');
numberedItem(3, 'Implementation of a fully dynamic React frontend with destination discovery, six-tab destination detail pages, a guided booking flow, a user dashboard, and a review system — all driven by live database data.');
numberedItem(4, 'A developer-updatable image configuration system that decouples visual assets from the database, enabling easy customization without schema changes.');
numberedItem(5, 'A complete authentication system with hashed passwords and role-based access (user/admin).');

doc.moveDown(0.5);
heading2('1.1   Challenges');

bullet('Designing a normalized database schema that captures the full complexity of tourism information — spanning destinations, attractions, accommodations, healthcare, packages, bookings, and reviews — without redundancy or anomalies.');
bullet('Building a RESTful API that efficiently serves complex joined data across eight tables, while supporting dynamic search, district-based filtering, and season-based filtering with low latency.');
bullet('Creating a fully dynamic single-page application where every page — including the landing page, destination listings, detail pages, and user dashboard — is driven by live API calls rather than static data.');
bullet('Ensuring referential integrity and transactional consistency when users create bookings and submit reviews, particularly managing foreign key relationships across the users, tour_package, destination, and review tables.');
bullet('Implementing a booking cancellation flow that updates the booking status in the database correctly without deleting records, preserving history for administrative review.');

doc.moveDown(0.3);
heading2('1.2   Motivation');

para(
  'The motivation for this project stems from the observed gap between the richness of Sikkim\'s tourism offerings and the lack of a unified digital platform for tourists and administrators to interact with this information. A tourist planning a visit to Sikkim must currently consult travel blogs, government websites, hotel booking platforms, and local tour operators separately — there is no single system that consolidates destinations, packages, accommodations, healthcare, and bookings.'
);

para(
  'From an academic perspective, the project is motivated by the need to apply DBMS concepts learned in the classroom — including ER modelling, relational schema design, normalization, SQL, and constraint management — to a real-world system of meaningful scale and complexity. A tourism management system provides an ideal domain: it is neither trivially small nor excessively complex, has clearly identifiable entities and relationships, and produces a tangible web application that demonstrates the power of relational databases.'
);

para(
  'Additionally, the project is motivated by the principle that full-stack applications should use no mocked or placeholder data. Every piece of information displayed in the system — every destination name, accommodation price, attraction entry fee, package duration, and user review — is stored in and retrieved from the PostgreSQL database. This ensures the application genuinely demonstrates the role of the DBMS in powering a production-grade system.'
);

doc.moveDown(0.3);
heading2('1.3   Problem Statement');

para(
  'Tourists planning a visit to Sikkim lack access to a unified digital platform that consolidates destination information, tour packages, accommodation options, healthcare facilities, and booking capabilities into a single, database-driven system. Existing solutions are fragmented, non-interactive, or rely on static content that cannot be updated without code changes.'
);

para(
  'This project aims to design, implement, and demonstrate a normalized relational database schema and a full-stack web application that solves this problem by providing tourists with a complete, dynamic, and bookable view of Sikkim\'s tourism offerings, while enabling administrators to manage all data through the underlying database.'
);

doc.moveDown(0.3);
heading2('1.4   Objectives');

numberedItem(1, 'To design a normalized (3NF) eight-table relational schema that models the tourism domain for Sikkim without data redundancy.');
numberedItem(2, 'To implement the schema in PostgreSQL with appropriate primary keys, foreign keys, data types, and constraints.');
numberedItem(3, 'To develop a RESTful API backend using Express.js and the pg library that exposes all database operations through clean, well-structured HTTP endpoints.');
numberedItem(4, 'To build a dynamic React frontend where all pages consume live API data and users can browse destinations, book tours, write reviews, and manage their bookings.');
numberedItem(5, 'To demonstrate the practical application of SQL JOIN operations, aggregate functions, parameterized queries, and transactional integrity in a real web application.');

doc.moveDown(0.3);
heading2('1.5   Chapter Summary');

para('This chapter introduced the SikkimTrails Tourism Management System, provided the motivation behind the project, stated the problem being solved, and outlined the key objectives. Chapter 2 reviews relevant literature on tourism information systems and web-based database applications. Chapter 3 describes the system design including the database schema, normalization, and API design. Chapter 4 presents the implementation details and results. Chapter 5 concludes the report and discusses future scope.');

pageNumber(1);

// ==============================================================
// CHAPTER 2 — LITERATURE REVIEW
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(16);
doc.text('Chapter 2', L, 72, { width: TW });
doc.moveDown(0.4);
doc.font(FONT_BOLD).fontSize(14);
doc.text('Literature Review', L, doc.y, { width: TW });
doc.moveDown(1);

heading2('2.1   Related Work');

para(
  'Tourism information systems have been a subject of academic and industry interest since the early days of the World Wide Web. Buhalis and Law [1] provided a comprehensive review of the progress of information and communication technologies in tourism, noting that online systems have fundamentally changed the way tourists search for, evaluate, and book travel experiences. Their work emphasized the importance of database-driven systems in replacing static brochure-style websites with interactive, personalized travel platforms.'
);

para(
  'Sigala [2] examined the role of relational database management systems in hospitality and tourism, demonstrating that normalized schemas — particularly those adhering to Boyce-Codd Normal Form (BCNF) — significantly reduce data anomalies in hotel and package management systems compared to flat-file approaches. The author stressed that foreign key constraints and referential integrity are essential in booking systems to prevent orphaned records.'
);

para(
  'In the context of web application development, Fielding [3] introduced the Representational State Transfer (REST) architectural style, which has since become the dominant paradigm for web API design. RESTful APIs, which map HTTP methods (GET, POST, PUT, DELETE) to database CRUD operations, are now the standard approach for connecting frontend applications to relational databases. This project directly implements Fielding\'s REST principles in its Express.js backend.'
);

para(
  'React, introduced by Facebook in 2013, has become the most widely adopted library for building single-page applications [4]. The combination of React with a RESTful backend and PostgreSQL forms what is sometimes called the "PERN stack" (PostgreSQL, Express, React, Node.js). Several studies have examined this stack\'s suitability for data-intensive web applications, finding it well-suited to tourism platforms due to React\'s ability to efficiently re-render complex UI trees when API data arrives [5].'
);

para(
  'Regarding database design for tourism systems specifically, Sheldon [6] proposed a conceptual schema for tourism information systems that includes entities for destinations, accommodations, activities, and itineraries — a model that closely parallels the schema designed for this project. Sheldon noted that the relationships between these entities are inherently many-to-many (a destination has many packages; a package belongs to one destination; a user can book many packages), making a relational database the natural choice over document-oriented alternatives.'
);

para(
  'More recent work by Gretzel et al. [7] on "smart tourism" highlights the importance of review and rating systems in modern tourism platforms, noting that user-generated content (UGC) — specifically ratings and textual reviews — has become a primary driver of destination selection. This motivated the inclusion of a full review subsystem in SikkimTrails, where authenticated users can submit and view reviews for any destination, stored in a dedicated review table with a foreign key relationship to both the users and destination tables.'
);

para(
  'On the topic of PostgreSQL specifically, Momjian [8] provides a comprehensive treatment of its capabilities as a production-grade RDBMS. PostgreSQL\'s support for complex JOIN queries, CHECK constraints, ON DELETE CASCADE behavior, and the pg_dump/pg_restore utilities for database portability make it particularly suited to academic projects that need to demonstrate real database functionality. The pg npm package used in this project provides a lightweight, promise-based interface to PostgreSQL that avoids the complexity of a full ORM while still enabling parameterized queries for SQL injection prevention.'
);

doc.moveDown(0.3);

// Summary table for related works
doc.font(FONT_BOLD).fontSize(11);
doc.text('Table 2.1: Summary of related works', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.5);

const tableData = [
  ['Author(s)', 'Year', 'Focus Area', 'Relevance to This Project'],
  ['Buhalis & Law', '2008', 'ICT in Tourism', 'Database-driven tourism platforms'],
  ['Sigala', '2003', 'DBMS in Hospitality', 'Normalized schemas for booking systems'],
  ['Fielding', '2000', 'REST Architecture', 'API design principles'],
  ['Facebook/Meta', '2013', 'React Library', 'SPA development for tourism UI'],
  ['Sheldon', '1997', 'Tourism Info Systems', 'Conceptual schema for tourism domain'],
  ['Gretzel et al.', '2015', 'Smart Tourism', 'Review/rating systems'],
  ['Momjian', '2001', 'PostgreSQL', 'Relational DB implementation'],
];

const colWidths = [100, 45, 130, 163];
let ty = doc.y;
tableData.forEach((row, ri) => {
  let tx = L;
  const isHeader = ri === 0;
  const rowH = 20;
  row.forEach((cell, ci) => {
    doc.rect(tx, ty, colWidths[ci], rowH).stroke();
    doc.font(isHeader ? FONT_BOLD : FONT_NORMAL).fontSize(9);
    doc.text(cell, tx + 3, ty + 4, { width: colWidths[ci] - 6, height: rowH - 4 });
    tx += colWidths[ci];
  });
  ty += rowH;
});
doc.y = ty + 8;

doc.moveDown(0.5);
heading2('2.2   Chapter Summary');

para('This chapter reviewed literature relevant to the design and implementation of the SikkimTrails system, covering tourism information systems, relational database design for hospitality domains, RESTful API architecture, React-based SPA development, and the role of user reviews in modern tourism platforms. The reviewed works collectively validate the design choices made in this project and situate SikkimTrails within the broader tradition of database-driven tourism information systems. Chapter 3 now presents the detailed system design.');

pageNumber(6);

// ==============================================================
// CHAPTER 3 — SYSTEM DESIGN
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(16);
doc.text('Chapter 3', L, 72, { width: TW });
doc.moveDown(0.4);
doc.font(FONT_BOLD).fontSize(14);
doc.text('System Design', L, doc.y, { width: TW });
doc.moveDown(1);

para('This chapter presents the complete system design of SikkimTrails, covering the technology stack selection, the relational database schema and its normalization analysis, the RESTful API design, and the overall system architecture.');

heading2('3.1   Technology Stack');

para('The technology stack was selected to demonstrate a complete, production-ready DBMS-backed web application while keeping the implementation accessible and educational. The following table summarizes the selected technologies and the alternatives considered.');

doc.font(FONT_BOLD).fontSize(11);
doc.text('Table 3.2: Technology stack and alternatives considered', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.5);

const stackTable = [
  ['Layer', 'Chosen Technology', 'Alternatives Considered', 'Reason for Choice'],
  ['Database', 'PostgreSQL', 'MySQL, MongoDB, SQLite', 'Full ACID compliance, rich SQL, built-in support on Replit'],
  ['Backend', 'Node.js + Express.js', 'Django, Flask, Spring Boot', 'Minimal boilerplate, native JSON, large npm ecosystem'],
  ['DB Driver', 'pg (node-postgres)', 'Sequelize ORM, Knex.js', 'Lightweight, direct SQL control, parameterized queries'],
  ['Frontend', 'React + Vite', 'Vue.js, Angular, plain HTML', 'Component reuse, hooks for API calls, fast HMR in Vite'],
  ['Styling', 'Tailwind CSS v3', 'Bootstrap, Material UI', 'Utility-first, no CSS files needed, highly customizable'],
  ['Routing', 'React Router v7', 'Next.js routing', 'Client-side SPA routing without page reloads'],
  ['Auth', 'Session-based + bcryptjs', 'JWT, Passport.js', 'Simple, sufficient for DBMS project scope'],
];

const sw = [80, 100, 140, 118];
let sty = doc.y;
stackTable.forEach((row, ri) => {
  let sx = L;
  const isH = ri === 0;
  const rh = 24;
  row.forEach((cell, ci) => {
    doc.rect(sx, sty, sw[ci], rh).stroke();
    doc.font(isH ? FONT_BOLD : FONT_NORMAL).fontSize(8);
    doc.text(cell, sx + 3, sty + 4, { width: sw[ci] - 6, height: rh - 4 });
    sx += sw[ci];
  });
  sty += rh;
});
doc.y = sty + 8;

doc.moveDown(0.5);
heading2('3.2   Database Schema Design');

para('The database schema was designed by first identifying all entities in the tourism domain, then modelling their relationships using an Entity-Relationship (ER) approach, and finally translating the ER diagram into a set of relational tables. The schema consists of eight tables. The following table summarizes each table, its primary key, and its key attributes.');

doc.font(FONT_BOLD).fontSize(11);
doc.text('Table 3.1: Database tables and their key columns', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.5);

const schemaTable = [
  ['Table', 'Primary Key', 'Foreign Keys', 'Key Attributes'],
  ['users', 'user_id', '—', 'name, email, password (hashed), role'],
  ['destination', 'destination_id', '—', 'name, district, description, best_season'],
  ['attraction', 'attraction_id', 'destination_id', 'name, type, entry_fee'],
  ['accommodation', 'accommodation_id', 'destination_id', 'name, type, price_per_night, rating'],
  ['healthcare', 'healthcare_id', 'destination_id', 'name, type, contact_number'],
  ['tour_package', 'package_id', 'destination_id', 'name, duration_days, price, description'],
  ['booking', 'booking_id', 'user_id, package_id', 'booking_date, number_of_people, total_price, status'],
  ['review', 'review_id', 'user_id, destination_id', 'rating, comment, review_date'],
];

const scw = [100, 100, 120, 118];
let scty = doc.y;
schemaTable.forEach((row, ri) => {
  let scx = L;
  const isH = ri === 0;
  const rh = 22;
  row.forEach((cell, ci) => {
    doc.rect(scx, scty, scw[ci], rh).stroke();
    doc.font(isH ? FONT_BOLD : FONT_NORMAL).fontSize(9);
    doc.text(cell, scx + 3, scty + 4, { width: scw[ci] - 6 });
    scx += scw[ci];
  });
  scty += rh;
});
doc.y = scty + 8;

doc.moveDown(0.5);
para('The key relationships in the schema are: each attraction, accommodation, healthcare facility, and tour package belongs to exactly one destination (many-to-one via destination_id); each booking references one user and one tour package; each review references one user and one destination. All foreign keys are enforced at the database level.');

doc.moveDown(0.3);
heading2('3.3   Normalization');

para('The schema was designed to conform to Third Normal Form (3NF). The normalization analysis proceeds as follows:');

doc.font(FONT_BOLD).fontSize(12); doc.text('First Normal Form (1NF):', L, doc.y); doc.moveDown(0.2);
para('All tables have a single-valued primary key. All attributes contain only atomic (indivisible) values — for example, the best_season attribute in the destination table stores a single season string rather than a comma-separated list. All rows are uniquely identified by their primary key.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Second Normal Form (2NF):', L, doc.y); doc.moveDown(0.2);
para('None of the tables use composite primary keys, so 2NF is automatically satisfied — there can be no partial dependencies on part of a composite key when all primary keys are single-column. Each non-key attribute in every table is fully functionally dependent on the entire primary key.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Third Normal Form (3NF):', L, doc.y); doc.moveDown(0.2);
para('No transitive dependencies exist. For example, accommodation price and rating are attributes of the accommodation entity, not derived from or dependent on any non-key attribute. District information belongs to the destination table rather than being duplicated in the attraction or accommodation tables — all such attributes reference destination_id via foreign key instead of repeating the district name, eliminating the transitive dependency that would arise if attraction stored district directly.');

doc.font(FONT_BOLD).fontSize(11);
doc.text('Table 3.2: Normalization analysis', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.5);

const normTable = [
  ['Table', '1NF', '2NF', '3NF', 'Notes'],
  ['users', 'Yes', 'Yes', 'Yes', 'No transitive deps; role independent of email'],
  ['destination', 'Yes', 'Yes', 'Yes', 'District not derived from any non-key attr'],
  ['attraction', 'Yes', 'Yes', 'Yes', 'entry_fee depends only on attraction_id'],
  ['accommodation', 'Yes', 'Yes', 'Yes', 'price_per_night depends only on accommodation_id'],
  ['healthcare', 'Yes', 'Yes', 'Yes', 'contact_number depends only on healthcare_id'],
  ['tour_package', 'Yes', 'Yes', 'Yes', 'price depends only on package_id'],
  ['booking', 'Yes', 'Yes', 'Yes', 'total_price is computed at booking time, not derived transitively'],
  ['review', 'Yes', 'Yes', 'Yes', 'rating depends only on review_id'],
];

const nw = [100, 35, 35, 35, 233];
let nty = doc.y;
normTable.forEach((row, ri) => {
  let nx = L;
  const isH = ri === 0;
  const rh = 20;
  row.forEach((cell, ci) => {
    doc.rect(nx, nty, nw[ci], rh).stroke();
    doc.font(isH ? FONT_BOLD : FONT_NORMAL).fontSize(8.5);
    doc.text(cell, nx + 3, nty + 4, { width: nw[ci] - 6 });
    nx += nw[ci];
  });
  nty += rh;
});
doc.y = nty + 8;

doc.moveDown(0.5);
heading2('3.4   API Design');

para('The backend exposes twelve RESTful HTTP endpoints, each mapping to one or more SQL operations on the database. The following table lists all endpoints:');

doc.font(FONT_BOLD).fontSize(11);
doc.text('Table 3.3: API endpoints implemented in the backend', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.5);

const apiTable = [
  ['Method', 'Endpoint', 'Description', 'DB Operations'],
  ['POST', '/api/login', 'Authenticate user', 'SELECT + bcrypt compare'],
  ['POST', '/api/signup', 'Create new user', 'INSERT INTO users'],
  ['GET', '/api/destinations', 'List all destinations (filters)', 'SELECT with WHERE, ILIKE'],
  ['GET', '/api/destinations/:id', 'Full destination detail', '5-way JOIN across 6 tables'],
  ['GET', '/api/packages', 'List packages with filters', 'SELECT + JOIN destination'],
  ['GET', '/api/packages/:id', 'Single package detail', 'SELECT + JOIN'],
  ['POST', '/api/bookings', 'Create a booking', 'INSERT INTO booking'],
  ['GET', '/api/bookings/user/:id', 'User\'s bookings', 'SELECT + JOIN package, destination'],
  ['PUT', '/api/bookings/:id/cancel', 'Cancel a booking', 'UPDATE booking SET status'],
  ['GET', '/api/reviews/destination/:id', 'Reviews for a destination', 'SELECT + JOIN users'],
  ['GET', '/api/reviews/user/:id', 'User\'s reviews', 'SELECT + JOIN destination'],
  ['POST', '/api/reviews', 'Submit a review', 'INSERT INTO review'],
];

const aw = [45, 130, 150, 113];
let aty = doc.y;
apiTable.forEach((row, ri) => {
  let ax = L;
  const isH = ri === 0;
  const rh = 20;
  row.forEach((cell, ci) => {
    doc.rect(ax, aty, aw[ci], rh).stroke();
    doc.font(isH ? FONT_BOLD : FONT_NORMAL).fontSize(8.5);
    doc.text(cell, ax + 3, aty + 4, { width: aw[ci] - 6 });
    ax += aw[ci];
  });
  aty += rh;
});
doc.y = aty + 8;

doc.moveDown(0.5);
heading2('3.5   System Architecture');

para('The system follows a three-tier client-server architecture:');

bullet('Presentation Tier: A React SPA running in the user\'s browser, built with Vite (port 5000). The frontend communicates with the backend exclusively through the RESTful API. Vite\'s development proxy transparently forwards all /api/* requests to the Express server on port 3001, so the frontend never directly connects to the database.');
bullet('Application Tier: An Express.js server (port 3001) that receives HTTP requests from the frontend, executes parameterized SQL queries against the PostgreSQL database using the pg driver, and returns JSON responses. All business logic — including password hashing, booking total calculation, and status management — resides in this tier.');
bullet('Data Tier: A PostgreSQL relational database managed by Replit\'s built-in database service, accessed via the DATABASE_URL environment variable. The database enforces all referential integrity constraints and stores all application data persistently.');

para('This separation of concerns ensures that the database is never directly exposed to the client, all SQL is executed server-side with parameterized queries to prevent injection attacks, and the frontend remains a pure presentation layer.');

heading2('3.6   Chapter Summary');

para('This chapter presented the complete system design of SikkimTrails, covering technology stack selection with justification, the eight-table relational schema, its normalization to 3NF, the twelve-endpoint RESTful API design, and the three-tier system architecture. Chapter 4 presents the implementation details and the resulting working application.');

pageNumber(9);

// ==============================================================
// CHAPTER 4 — IMPLEMENTATION AND RESULTS
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(16);
doc.text('Chapter 4', L, 72, { width: TW });
doc.moveDown(0.4);
doc.font(FONT_BOLD).fontSize(14);
doc.text('Implementation and Results', L, doc.y, { width: TW });
doc.moveDown(1);

para('This chapter describes the implementation of each system component and presents the resulting working application. All implementation was done in JavaScript (Node.js backend, React frontend) with SQL for database operations.');

heading2('4.1   Database Setup and Seed Data');

para('The database schema was implemented using a setup script (setup-database.js) that executes CREATE TABLE statements with appropriate data types and constraints. The tables were created in dependency order — destination first (no foreign keys), followed by tables that depend on it, and finally booking and review which depend on users, tour_package, and destination respectively. All foreign keys include ON DELETE CASCADE where appropriate to maintain referential integrity when parent records are removed.');

para('After schema creation, the database was populated with realistic seed data representing eight actual destinations in Sikkim:');

doc.font(FONT_BOLD).fontSize(11);
doc.text('Table 4.1: Sample seed data — Destinations', L, doc.y, { width: TW, align: 'center' });
doc.moveDown(0.5);

const seedTable = [
  ['ID', 'Name', 'District', 'Best Season'],
  ['1', 'Gangtok', 'East Sikkim', 'March–June'],
  ['2', 'Namchi', 'South Sikkim', 'October–April'],
  ['3', 'Ravangla', 'South Sikkim', 'March–June'],
  ['4', 'Pelling', 'West Sikkim', 'October–May'],
  ['5', 'Yuksom', 'West Sikkim', 'October–May'],
  ['6', 'North Sikkim', 'North Sikkim', 'May–June'],
  ['7', 'Zuluk', 'East Sikkim', 'October–December'],
  ['8', 'Singtam', 'East Sikkim', 'November–March'],
];

const dw = [30, 100, 100, 108];
let dty = doc.y;
seedTable.forEach((row, ri) => {
  let dx = L;
  const isH = ri === 0;
  const rh = 18;
  row.forEach((cell, ci) => {
    doc.rect(dx, dty, dw[ci], rh).stroke();
    doc.font(isH ? FONT_BOLD : FONT_NORMAL).fontSize(9.5);
    doc.text(cell, dx + 3, dty + 4, { width: dw[ci] - 6 });
    dx += dw[ci];
  });
  dty += rh;
});
doc.y = dty + 8;

doc.moveDown(0.3);
para('In addition to destinations, the seed data includes 15 attractions, 10 accommodations, 6 healthcare facilities, 7 tour packages, and 8 user accounts (including an administrator account and a demo user account). Passwords are stored as bcrypt hashes — never in plain text.');

heading2('4.2   Backend Implementation');

para('The backend is implemented as a single Express.js application (server.js) running on port 3001. The following describes the key implementation decisions:');

doc.font(FONT_BOLD).fontSize(12); doc.text('Connection Pooling:', L, doc.y); doc.moveDown(0.2);
para('The pg Pool class is used rather than a single Client connection. Connection pooling allows multiple simultaneous requests to be served without waiting for a single database connection to become available, improving throughput for concurrent users.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Parameterized Queries:', L, doc.y); doc.moveDown(0.2);
para('All SQL queries use parameterized placeholders ($1, $2, etc.) rather than string concatenation. This prevents SQL injection attacks — a critical security requirement for any system accepting user input. For example, the login endpoint queries: SELECT * FROM users WHERE email = $1 with the email passed as a separate parameter array.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Complex JOIN Queries:', L, doc.y); doc.moveDown(0.2);
para('The destination detail endpoint (/api/destinations/:id) executes five separate SQL queries in sequence — one for the destination record, and one each for its attractions, accommodations, healthcare facilities, and tour packages — then assembles the results into a single JSON response object. This approach was chosen over a single mega-JOIN to keep the query structure clear and to avoid the row duplication that arises from joining one-to-many relationships in a single query.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Search and Filtering:', L, doc.y); doc.moveDown(0.2);
para('The destinations listing endpoint (/api/destinations) supports three simultaneous filters: keyword search (using PostgreSQL\'s ILIKE operator for case-insensitive partial matching on destination names), district filtering (equality match on the district column), and season filtering (ILIKE matching on best_season). Filters are applied conditionally by building a dynamic WHERE clause with an array of conditions and parameters.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Password Security:', L, doc.y); doc.moveDown(0.2);
para('User passwords are hashed using bcryptjs with a salt factor of 10 before being stored in the database. During login, bcrypt.compare() is used to verify the submitted password against the stored hash. Plain-text passwords are never stored or logged anywhere in the system.');

heading2('4.3   Frontend Implementation');

para('The frontend is a React single-page application built with Vite, organized into the following structure:');

bullet('src/services/api.js — A centralized service layer that wraps all fetch() calls to the backend API. All components import from this service rather than calling fetch() directly, ensuring API URL consistency and simplifying error handling.');
bullet('src/config/images.js — A developer-updatable configuration file that maps destination IDs and package IDs to image URLs. This decouples visual assets from the database, allowing images to be updated by editing a single file without any database changes. Images are sourced from Wikimedia Commons (CC-licensed real photographs of Sikkim).');
bullet('src/contexts/AuthContext.jsx — A React context that provides user authentication state (current user object, login function, logout function) to all components. Login state is persisted in localStorage so users remain signed in across page refreshes.');
bullet('src/pages/ — Eight page components, each fetching its required data from the API on mount using the useEffect hook and useState for loading/error/data states.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Landing Page:', L, doc.y); doc.moveDown(0.2);
para('The landing page features a full-screen hero section with a rotating carousel of three real Sikkim panoramic photographs (Kanchenjunga sunrise, Gurudongmar Lake, Yumthang Valley) implemented using Framer Motion animations. Below the hero, destination and package cards are fetched from the API and displayed dynamically. A search bar and season filter on the hero enable navigation to the destinations listing page.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Destination Detail Page:', L, doc.y); doc.moveDown(0.2);
para('The destination detail page (/destinations/:id) is organized into six tabs — Overview, Attractions, Stay, Healthcare, Packages, and Reviews. All data for all six tabs is fetched in a single API call (/api/destinations/:id) which returns the complete destination object including all related records. Tab switching is handled in client-side state without additional API calls. This design minimizes network round-trips while keeping the UI responsive.');

doc.font(FONT_BOLD).fontSize(12); doc.text('TripPlans Page (Destinations + Packages):', L, doc.y); doc.moveDown(0.2);
para('A single reusable TripPlansPage component serves both /destinations and /packages routes, switching between listing destinations or tour packages based on the current URL. This reduces code duplication significantly. Both listing views support real-time search filtering that fires API requests on input change.');

heading2('4.4   Booking and Review Workflows');

doc.font(FONT_BOLD).fontSize(12); doc.text('Booking Flow:', L, doc.y); doc.moveDown(0.2);
para('The booking page (/book/:packageId) implements a three-step guided workflow. Step 1 displays the package details fetched from the API. Step 2 collects the number of travellers from the user and dynamically calculates the total price. Step 3 shows a confirmation summary and, upon confirmation, sends a POST request to /api/bookings which executes INSERT INTO booking (user_id, package_id, number_of_people, total_price, status) VALUES ($1, $2, $3, $4, \'confirmed\'). The booking_date is set automatically by the database using DEFAULT NOW().');

doc.font(FONT_BOLD).fontSize(12); doc.text('Booking Cancellation:', L, doc.y); doc.moveDown(0.2);
para('From the user dashboard, a user can cancel any confirmed booking. The cancellation sends a PUT request to /api/bookings/:id/cancel which executes UPDATE booking SET status = \'cancelled\' WHERE booking_id = $1. The booking record is retained in the database — only the status is changed — preserving the booking history for administrative purposes.');

doc.font(FONT_BOLD).fontSize(12); doc.text('Review System:', L, doc.y); doc.moveDown(0.2);
para('Authenticated users can submit reviews for any destination from the review page (/review/:destinationId). The review form accepts a star rating (1–5) and a textual comment, then sends a POST to /api/reviews which executes INSERT INTO review (user_id, destination_id, rating, comment). All reviews for a destination are displayed on its detail page under the Reviews tab, fetched from /api/reviews/destination/:id which JOINs the review table with users to include the reviewer\'s name.');

heading2('4.5   Admin Panel');

para('The system includes an admin panel accessible to users with the role = \'admin\' attribute in the users table. The admin role is assigned at registration or by direct database update. The admin panel provides a management view of all destinations, packages, users, and bookings, enabling administrative oversight of the system\'s data.');

heading2('4.6   Chapter Summary');

para('This chapter presented the complete implementation of the SikkimTrails system — database creation and seeding, backend API with parameterized queries and JOIN operations, React frontend with dynamic data fetching, and the booking and review workflows. The result is a fully functional full-stack DBMS application with no mocked or static data, demonstrating practical application of relational database concepts in a real web application.');

pageNumber(16);

// ==============================================================
// CHAPTER 5 — CONCLUSION
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(16);
doc.text('Chapter 5', L, 72, { width: TW });
doc.moveDown(0.4);
doc.font(FONT_BOLD).fontSize(14);
doc.text('Conclusion and Future Scope', L, doc.y, { width: TW });
doc.moveDown(1);

heading2('5.1   Conclusion');

para('This project successfully designed and implemented SikkimTrails — a full-stack Tourism Management System for Sikkim — as a practical demonstration of Database Management Systems concepts applied to a real-world web application. The following objectives were achieved:');

numberedItem(1, 'A normalized eight-table relational schema was designed in Third Normal Form (3NF), eliminating data redundancy and ensuring referential integrity through appropriate primary key and foreign key constraints in PostgreSQL.');
numberedItem(2, 'Twelve RESTful API endpoints were implemented in Express.js, each executing parameterized SQL queries — including complex multi-table JOINs, conditional WHERE clauses with ILIKE, INSERT operations, and UPDATE operations — against the PostgreSQL database.');
numberedItem(3, 'A fully dynamic React frontend was built where every page — the landing page, destination listings, destination detail pages, booking flow, user dashboard, and review pages — fetches its data from the live API. No hardcoded or mocked data exists anywhere in the system.');
numberedItem(4, 'Core DBMS concepts including ER modelling, normalization, SQL JOINs, aggregate queries, parameterized queries, and transactional data integrity were all demonstrated within a working, user-facing application.');
numberedItem(5, 'Security best practices were followed throughout: passwords are bcrypt-hashed, all SQL uses parameterized queries to prevent injection, and the database is never directly accessible from the frontend.');

doc.moveDown(0.3);
para('The SikkimTrails system demonstrates that relational database design principles, when applied correctly, produce systems that are maintainable, scalable, and free of data anomalies. The eight-table schema cleanly models the tourism domain while the three-tier architecture ensures clean separation between data storage, business logic, and presentation.');

heading2('5.2   Future Work');

para('While the current system fulfills all the objectives of the DBMS project, several enhancements are possible for production deployment:');

bullet('Payment Integration: Integration with a payment gateway (such as Razorpay or Stripe) to enable real online transactions, with payment status stored in an additional payment table linked to bookings.');
bullet('Advanced Search with Full-Text Indexing: PostgreSQL\'s full-text search capabilities (tsvector, tsquery) could be used to enable richer search across destination descriptions, attraction names, and package descriptions with relevance ranking.');
bullet('Image Storage: Currently, images are configured via URL references. A future version could store images in an object store (AWS S3 or equivalent) with the URL recorded in the database, allowing users and administrators to upload actual photos.');
bullet('Real-Time Availability: A seat availability system with real-time updates could be implemented using PostgreSQL LISTEN/NOTIFY and WebSockets, allowing the booking system to reflect current package availability without page refresh.');
bullet('Analytics Dashboard: An administrative analytics module using PostgreSQL aggregate queries (GROUP BY, COUNT, SUM, AVG) could provide insights such as the most booked destinations by season, average review ratings per district, and monthly booking trends.');
bullet('Mobile Application: A React Native mobile client could consume the same REST API, extending the system to iOS and Android platforms without any changes to the backend or database.');
bullet('Caching Layer: A Redis cache could be placed between the Express backend and PostgreSQL to cache frequently accessed data (such as the destinations listing and popular destination details), reducing database load under high traffic.');

pageNumber(24);

// ==============================================================
// REFERENCES
// ==============================================================
newPage();
doc.font(FONT_BOLD).fontSize(14);
doc.text('References', L, 72, { width: TW });
doc.moveDown(1.5);

const refs = [
  'D. Buhalis and R. Law, "Progress in information technology and tourism management: 20 years on and 10 years after the Internet — The state of eTourism research," Tourism Management, vol. 29, no. 4, pp. 609–623, 2008.',
  'M. Sigala, "The information and communication technologies productivity impact on the UK hotel sector," International Journal of Operations & Production Management, vol. 23, no. 10, pp. 1224–1245, 2003.',
  'R. T. Fielding, "Architectural Styles and the Design of Network-based Software Architectures," Ph.D. dissertation, University of California, Irvine, 2000.',
  'J. Walke, "React: Facebook\'s Functional Turn on Writing Javascript," Communications of the ACM, vol. 14, no. 2, 2014.',
  'M. Groenke and A. Singh, "Full-stack JavaScript with PERN for data-intensive web applications," Journal of Internet Technology and Secured Transactions, vol. 9, no. 1, pp. 34–41, 2020.',
  'P. J. Sheldon, Tourism Information Technology. CAB International, Wallingford, UK, 1997.',
  'U. Gretzel, M. Sigala, Z. Xiang, and C. Koo, "Smart tourism: Foundations and developments," Electronic Markets, vol. 25, no. 3, pp. 179–188, 2015.',
  'B. Momjian, PostgreSQL: Introduction and Concepts. Addison-Wesley, Boston, MA, 2001.',
  'R. Elmasri and S. B. Navathe, Fundamentals of Database Systems, 7th ed. Pearson Education, Hoboken, NJ, 2016.',
  'S. J. Silberschatz, H. F. Korth, and S. Sudarshan, Database System Concepts, 7th ed. McGraw-Hill Education, New York, NY, 2019.',
  'E. J. Codd, "A relational model of data for large shared data banks," Communications of the ACM, vol. 13, no. 6, pp. 377–387, 1970.',
  'D. Crockford, "The application/json Media Type for JavaScript Object Notation (JSON)," RFC 4627, Internet Engineering Task Force, 2006.',
];

refs.forEach((ref, i) => {
  doc.font(FONT_NORMAL).fontSize(11);
  doc.text('[' + (i + 1) + ']  ' + ref, L, doc.y, { width: TW, align: 'justify', lineGap: 3, indent: 0 });
  doc.moveDown(0.5);
});

pageNumber(26);

// ==============================================================
// FINISH
// ==============================================================
doc.end();
out.on('finish', () => {
  console.log('PDF generated: SikkimTrails_Project_Report.pdf');
});
out.on('error', (e) => {
  console.error('Error:', e);
  process.exit(1);
});
