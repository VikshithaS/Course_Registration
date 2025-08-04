import React, { useState, useEffect } from 'react';
import './course.css';  // Make sure this file exists in the same folder

function CourseForm({ course, onSave }) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    credits: ''
  });

  // Load course data into the form when editing
  useEffect(() => {
    if (course) setFormData(course);
  }, [course]);

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.code||!formData.name|| !formData.credits) return;

    onSave({ ...formData, credits: parseInt(formData.credits) });

    // Clear form after saving
    setFormData({ code: '', name: '', credits: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="code"
        placeholder="Code"
        value={formData.code}
        onChange={handleChange}
        className="myinput"
      />
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="myinput"
      />
      <input
        name="credits"
        type="number"
        placeholder="Credits"
        value={formData.credits}
        onChange={handleChange}
        className="myinput"
      />
      <button type="submit">
        {course ? 'Update' : 'Add'} Course
      </button>
    </form>
  );
}

export default CourseForm;