import React, { useState } from "react";

function UserProfile() {
  // Initial state object
  const initialProfile = {
    name: "Alex",
    age: 25,
    bio: "Frontend Developer",
  };

  const [profile, setProfile] = useState(initialProfile);

  // Handle input changes safely
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prevProfile) => ({
      ...prevProfile,          // 👈 prevents wiping other fields
      [name]: name === "age" ? Number(value) : value,
    }));
  };

  // Reset profile
  const handleReset = () => {
    setProfile(initialProfile);
  };

  return (
    <div>
      {/* Display Info */}
      <h1>{profile.name}</h1>
      <p>Age: {profile.age}</p>
      <p>{profile.bio}</p>

      <hr />

      {/* Inputs */}
      <input
        type="text"
        name="name"
        value={profile.name}
        onChange={handleChange}
        placeholder="Name"
      />

      <input
        type="number"
        name="age"
        value={profile.age}
        onChange={handleChange}
        placeholder="Age"
      />

      <input
        type="text"
        name="bio"
        value={profile.bio}
        onChange={handleChange}
        placeholder="Bio"
      />

      <br /><br />

      {/* Reset */}
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default UserProfile;
 