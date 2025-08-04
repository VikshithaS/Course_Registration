import React from 'react';

function CourseList({ courses, onEdit, onDelete }) {
  if (!courses || courses.length === 0) {
    return <p>No courses available.</p>;
  }

  return (
    <table border="1" cellPadding="8" cellSpacing="0" style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>Code</th>
          <th>Name</th>
          <th>Credits</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {courses.map(course => (
          <tr key={course._id}>
            <td>{course.code}</td>
            <td>{course.name}</td>
            <td>{course.credits}</td>
            <td>
              <button onClick={() => onEdit(course)} style={{ marginRight: '8px' }}>Edit</button>
              <button onClick={() => onDelete(course._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CourseList;