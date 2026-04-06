import React, { useState, useEffect } from "react";
import "./EditProfile.css";

function EditProfile() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    location: "",
    memberSince: "" // keep track of join date too
  });

  // ✅ Load saved data when component mounts
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("userData"));
    if (savedData) {
      setFormData(savedData);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ If no memberSince yet, set it now
    if (!formData.memberSince) {
      const now = new Date();
      const monthYear = now.toLocaleString("default", { month: "long", year: "numeric" });
      formData.memberSince = monthYear;
    }

    localStorage.setItem("userData", JSON.stringify(formData));
    alert("Profile updated successfully!");
  };

  return (
    <div className="edit-profile">
      <h2>Edit Profile</h2>
      <form className="profile-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} />

        <label htmlFor="email">Email:</label>
        <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} />

        <label htmlFor="gender">Gender:</label>
        <select id="gender" name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Female">Female</option>
          <option value="Male">Male</option>
          <option value="Other">Other</option>
        </select>

        <label htmlFor="location">Location:</label>
        <input id="location" type="text" name="location" value={formData.location} onChange={handleChange} />

        {/* Optional: show Member Since as read-only */}
        {formData.memberSince && (
          <>
            <label>Member Since:</label>
            <input type="text" value={formData.memberSince} readOnly />
          </>
        )}

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditProfile;