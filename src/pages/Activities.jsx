import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Activities() {
  const [activities, setActivities] = useState([]);

  const [form, setForm] = useState({
    type: "",
    duration: "",
    caloriesBurned: "",
  });

  useEffect(() => {
    loadActivities();
  }, []);

  async function loadActivities() {
    try {
      const response = await api.get("/activities");
      setActivities(response.data);
    } catch (err) {
      console.log(err);
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function addActivity(e) {
    e.preventDefault();

    try {
      await api.post("/activities", form);

      alert("Activity Added");

      loadActivities();

      setForm({
        type: "",
        duration: "",
        caloriesBurned: "",
      });

    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Activities</h1>

      <form onSubmit={addActivity}>

        <input
          name="type"
          placeholder="Running"
          value={form.type}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="duration"
          placeholder="Duration"
          value={form.duration}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="caloriesBurned"
          placeholder="Calories"
          value={form.caloriesBurned}
          onChange={handleChange}
        />

        <br /><br />

        <button>Add Activity</button>

      </form>

      <hr />

      {activities.map((activity) => (
        <div
          key={activity.id}
          style={{
            border: "1px solid gray",
            marginBottom: "15px",
            padding: "10px",
          }}
        >
          <h3>{activity.type}</h3>

          <p>Duration : {activity.duration}</p>

          <p>Calories : {activity.caloriesBurned}</p>
        </div>
      ))}
    </div>
  );
}