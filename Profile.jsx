import { useState } from "react";

function Profile() {
  const [student, setStudent] = useState({
    name: "Sushant Verma",
    grade: "A",
    city: "Delhi",
  });

  const changeCity = () => {
    setStudent({
      ...student,
      city: "Hyderabad",
    });
  };

  return (
    <div>
      <h3>Name: {student.name}</h3>
      <h3>Grade: {student.grade}</h3>
      <h3>City: {student.city}</h3>

      <button onClick={changeCity}>
        Change City
      </button>
    </div>
  );
}

export default Profile;