import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';

function App() {
  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);

  // Fetch all courses from backend
  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/courses');
      setCourses(res.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Save a course (create or update)
  const handleSave = async (course) => {
    try {
      if (course._id) {
        // Update existing course
        await axios.put(`http://localhost:5000/api/courses/${course._id}`, course);
      } else {
        // Create new course
        await axios.post('http://localhost:5000/api/courses', course);
      }
      fetchCourses();
      setEditingCourse(null);
    } catch (error) {
      console.error('Error saving course:', error);
    }
  };

  // Delete a course by id
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`);
      fetchCourses();
    } catch (error) {
      console.error('Error deleting course:', error);
    }
  };

  return (
    <div className="App">
      <h1><b>Course Registration</b></h1>
      <CourseForm course={editingCourse} onSave={handleSave} />
      <CourseList courses={courses} onEdit={setEditingCourse} onDelete={handleDelete} />
    </div>
	
  );
}

export default App;