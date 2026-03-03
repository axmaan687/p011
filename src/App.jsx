import React from "react";

export default function App() {

  const student = {
    name: "Armaan Choudhury",
    regNo: "2500030936",
    department: "CSE",
  };

  const subjects = [
    { name: "Mathematics for AI", attendance: 85 },
    { name: "Data Structure & Algorithm", attendance: 72 },
    { name: "Digital Design & Computer Architecture", attendance: 58 },
    { name: "Frontend Development", attendance: 91 },
    { name: "Communication Skills for Engineers", attendance: 66 },
  ];

  // Function to decide card color
  const getColor = (percentage) => {
    if (percentage > 75) return "bg-green-100 border-green-500 text-green-700";
    if (percentage >= 60) return "bg-yellow-100 border-yellow-500 text-yellow-700";
    return "bg-red-100 border-red-500 text-red-700";
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* 🔵 Navigation Bar */}
      <nav className="bg-blue-700 text-white p-4 shadow-md">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
          <h1 className="text-xl font-bold">KL University - Attendance Dashboard</h1>
          
          <div className="mt-2 md:mt-0 space-y-1 md:space-y-0 md:space-x-6 md:flex text-sm">
            <p><span className="font-semibold"> Student Name:</span> {student.name}</p>
            <p><span className="font-semibold">Reg No:</span> {student.regNo}</p>
            <p><span className="font-semibold">Dept:</span> {student.department}</p>
          </div>
        </div>
      </nav>

      {/* 📊 Attendance Cards Section */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          <u>Subject Attendance Overview</u>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          
          {subjects.map((subject, index) => (
            <div
              key={index}
              className={`p-5 rounded-lg border-l-8 shadow-md ${getColor(subject.attendance)}`}
            >
              <h3 className="text-lg font-bold">{subject.name}</h3>
              <p className="mt-2 text-xl font-semibold">
                {subject.attendance}%
              </p>

              <p className="mt-1 text-sm">
                {subject.attendance > 75
                  ? "Excellent Attendance"
                  : subject.attendance >= 60
                  ? "Need Improvement"
                  : "Critical - Shortage"}
              </p>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}