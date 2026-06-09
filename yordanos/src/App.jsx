import React from 'react';
import './App.css'; // የ CSS ፋይሉን ማገናኘት እንዳትረሳ

// 1. Child Component
function CourseList({ courseName, duration, isAvailable }) {
  // በሁኔታው ላይ ተመስርቶ የካርድ እና የባጅ ክላስ መምረጫ
  const cardClass = isAvailable ? 'course-available' : 'course-closed';
  const badgeClass = isAvailable ? 'badge-available' : 'badge-closed';

  return (
    <div className={`course-card ${cardClass}`}>
      <h3 className="course-title">የኮርስ ስም: {courseName}</h3>
      <p className="course-duration">🕒 የሚፈጅበት ጊዜ: {duration}</p>
      
      {/* ሁኔታውን ይበልጥ ውብ በሆነ ባጅ ማሳያ */}
      <span className={`status-badge ${badgeClass}`}>
        {isAvailable ? "● ክፍት " : "○ ተዘግቷል"}
      </span>
    </div>
  );
}

// 2. Parent Component
export default function App() {
  return (
    <div className="app-container">
      <h1 className="main-title">ስልጠናዎች</h1>
      
      <CourseList courseName="React Development" duration="3 ወር" isAvailable={true} />

      <CourseList courseName="PHP & MySQL" duration="2 ወር" isAvailable={false} />
      <CourseList courseName="MongoDB" duration="1 ወር" isAvailable={true} />
      <CourseList courseName="Express Js" duration="4 ወር" isAvailable={false} />
    </div>
  );
}