import React, { useState } from "react";
import styles from "./BookingForm.module.css";
import CustomButton from "./buttons/CustomButton";

export default function BookingForm() {
  let [formData, setFormData] = useState({
    date: "",
    time: "",
    name: "",
    phone: "",
    person: "1 Person",
  });

  const onChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    let getExisting = JSON.parse(localStorage.getItem('booking')) || []
    getExisting.push(formData)
    localStorage.setItem('booking', JSON.stringify(getExisting))
    console.log(formData)
  }

  return (
    <div className={styles.formBox}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label>Date</label>
          <input type="date" name="date" onChange={onChange} />
        </div>

        <div className={styles.field}>
          <label>Time</label>
          <select name="time" onChange={onChange}>
            <option>06:30 PM</option>
            <option>07:00 PM</option>
            <option>07:30 PM</option>
          </select>
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            name="name"
            onChange={onChange}
          />
        </div>

        <div className={styles.field}>
          <label>Phone</label>
          <input
            type="text"
            placeholder="x-xxx-xxx-xxxx"
            name="phone"
            onChange={onChange}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label>Total Person</label>
        <select name="person" onChange={onChange}>
          <option>1 Person</option>
          <option>2 Persons</option>
          <option>3 Persons</option>
          <option>4 Persons</option>
        </select>
      </div>

      <CustomButton style={styles.submitBtn} handleClick={handleSubmit}/>
    </div>
  );
}
