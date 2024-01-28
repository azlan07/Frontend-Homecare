import React, { useState, useEffect } from 'react';
import { Navbar, Sidebar } from '../Components';

const Assignment = () => {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/assignment');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        setAssignments(data.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        {/* Konten utama aplikasi */}
        <div className="p-4 flex-1">
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-2 px-4">No</th>
                  <th className="py-2 px-4">Id Assignment</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((assignment, index) => (
                  <tr key={assignment.id}>
                    <td className="py-2 px-4">{index + 1}</td>
                    <td className="py-2 px-4">{assignment.id}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-100">
                  <th className="py-2 px-4">No</th>
                  <th className="py-2 px-4">Id Assignment</th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assignment;
