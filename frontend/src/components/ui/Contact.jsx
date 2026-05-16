import React, { useState } from "react";
import styles from "./Contact.module.css";
import CustomButton from "../buttons/CustomButton";


export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const oldData = JSON.parse(localStorage.getItem("contacts")) || [];
    const newContact = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString(),
    };

    const newData = [...oldData, newContact];
    localStorage.setItem("contacts", JSON.stringify(newData));

    setStatus("Message saved successfully.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className={styles.field}>
          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Write a subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label>Message</label>
          <textarea
            name="message"
            placeholder="Write your message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <CustomButton btnTxt="Send" style={styles.button}/>

        {status && <p className={styles.status}>{status}</p>}
      </form>
    </div>
  );
}