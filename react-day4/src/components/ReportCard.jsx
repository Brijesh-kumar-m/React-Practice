import React from "react";

function ReportCard() {
  const students = [
    { id: 1, name: "Brijesh Maurya", marks: 85 },
    { id: 2, name: "Rahul", marks: 78 },
    { id: 3, name: "Vineet", marks: 92 },
    { id: 4, name: "Shubham", marks: 94 },
    { id: 5, name: "Amit", marks: 93 },
    { id: 6, name: "Maurya", marks: 97 },
  ];

  const PASSING_MARKS = 40;

  // Get grade based on marks
  const getGrade = (marks) => {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";
    return "F";
  };

  // Check pass/fail
  const isPass = (marks) => marks >= PASSING_MARKS;

  // Find topper
  const topper = students.reduce((max, student) =>
    student.marks > max.marks ? student : max
  );

  // Calculate average
  const averageMarks =
    (students.reduce((sum, student) => sum + student.marks, 0) /
      students.length).toFixed(2);

  // Count pass and fail
  const passCount = students.filter((student) => isPass(student.marks)).length;
  const failCount = students.filter((student) => !isPass(student.marks)).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      {/* Main Container */}
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white p-8 rounded-lg shadow-lg mb-6">
          <h1 className="text-4xl font-bold text-center text-indigo-600 mb-2">
            Student Report Card
          </h1>
          <p className="text-center text-gray-600">Academic Performance Summary</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {/* Average Marks */}
          <div className="bg-white p-4 rounded-lg shadow-md">
            <p className="text-gray-600 text-sm font-semibold">Average Marks</p>
            <p className="text-3xl font-bold text-blue-600">{averageMarks}</p>
          </div>

          {/* Pass Count */}
          <div className="bg-white p-4 rounded-lg shadow-md">
            <p className="text-gray-600 text-sm font-semibold">Pass</p>
            <p className="text-3xl font-bold text-green-600">{passCount}</p>
          </div>

          {/* Fail Count */}
          <div className="bg-white p-4 rounded-lg shadow-md">
            <p className="text-gray-600 text-sm font-semibold">Fail</p>
            <p className="text-3xl font-bold text-red-600">{failCount}</p>
          </div>

          {/* Total Students */}
          <div className="bg-white p-4 rounded-lg shadow-md">
            <p className="text-gray-600 text-sm font-semibold">Total</p>
            <p className="text-3xl font-bold text-purple-600">{students.length}</p>
          </div>
        </div>

        {/* Topper Section */}
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-6 rounded-lg shadow-lg mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🏆</span>
            <h3 className="text-2xl font-bold text-white">Topper</h3>
          </div>
          <p className="text-white text-xl font-semibold">{topper.name}</p>
          <p className="text-white text-lg">Marks: {topper.marks}/100</p>
        </div>

        {/* Students List */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Results</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200 border-b-2 border-gray-300">
                <tr>
                  <th className="p-3 text-left text-gray-700 font-semibold">Name</th>
                  <th className="p-3 text-center text-gray-700 font-semibold">Marks</th>
                  <th className="p-3 text-center text-gray-700 font-semibold">Grade</th>
                  <th className="p-3 text-center text-gray-700 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-3 text-gray-800 font-medium">{student.name}</td>
                    <td className="p-3 text-center text-gray-700 font-semibold">
                      {student.marks}/100
                    </td>
                    <td className="p-3 text-center">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold">
                        {getGrade(student.marks)}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      {isPass(student.marks) ? (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold flex items-center justify-center gap-1 mx-auto w-fit">
                          ✓ Pass
                        </span>
                      ) : (
                        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full font-semibold flex items-center justify-center gap-1 mx-auto w-fit">
                          ✗ Fail
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-500 mt-4">Passing Marks: {PASSING_MARKS}</p>
        </div>
      </div>
    </div>
  );
}

export default ReportCard;