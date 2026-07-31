import { useState } from "react";

function Student() {
  const [name, setName] = useState("Guest");
  const [age, setAge] = useState(18);

  return (
    <div>
      <h3>Name: {name}</h3>
      <h3>Age: {age}</h3>

      <button onClick={() => setName("Sushil Verma")}>
        Change Name
      </button>

      <button onClick={() => setAge(age + 1)}>
        Change Age
      </button>
    </div>
  );
}

export default Student;