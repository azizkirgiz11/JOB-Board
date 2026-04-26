import React, { useState } from "react";
import { addJob } from "../firebase/api";
import styles from "../styles/JobForm.module.css";

function JobForm({ onJobAdded }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [category, setCategory] = useState("IT");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Каталарды сактоо үчүн state
  const [errors, setErrors] = useState({});

  const categories = [
    "IT", "Design", "Marketing", "Finance", 
    "Medicine", "Education", "Sales", "Construction", "Tourism"
  ];

  const validate = () => {
    let tempErrors = {};
    if (!title.trim()) tempErrors.title = "Кызматтын аталышын жазыңыз!";
    if (!company.trim()) tempErrors.company = "Компаниянын атын жазыңыз!";
    if (!description.trim()) tempErrors.description = "Сыпаттама толтурулушу керек!";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const newJob = {
      title,
      company,
      category,
      description,
      createdAt: new Date(),
    };

    try {
      setLoading(true);
      await addJob(newJob);

      setTitle("");
      setCompany("");
      setCategory("IT");
      setDescription("");
      setErrors({});

      onJobAdded();
    } catch (err) {
      console.error("Ката:", err);
      alert("Вакансия кошууда ката кетти!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Жаңы вакансия кошуу</h2>

      <div className={styles.inputGroup}>
        <input
          type="text"
          className={`${styles.input} ${errors.title ? styles.errorInput : ""}`}
          placeholder="Кызматтын аталышы"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <span className={styles.errorText}>{errors.title}</span>}
      </div>

      <div className={styles.inputGroup}>
        <input
          type="text"
          className={`${styles.input} ${errors.company ? styles.errorInput : ""}`}
          placeholder="Компания"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        {errors.company && <span className={styles.errorText}>{errors.company}</span>}
      </div>

      <div className={styles.inputGroup}>
        <select 
          className={styles.select}
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className={styles.inputGroup}>
        <textarea
          className={`${styles.textarea} ${errors.description ? styles.errorInput : ""}`}
          placeholder="Сыпаттама"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && <span className={styles.errorText}>{errors.description}</span>}
      </div>

      <button className={styles.button} type="submit" disabled={loading}>
        {loading ? "Жүктөлүүдө..." : "Кошуу"}
      </button>
    </form>
  );
}

export default JobForm;