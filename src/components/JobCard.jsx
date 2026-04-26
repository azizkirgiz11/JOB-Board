import React from "react";
import { deleteJob } from "../firebase/api";
import styles from "../styles/JobCard.module.css";

function JobCard({ job, onDelete }) {
  const handleDelete = async () => {
    if (window.confirm("Бул вакансияны өчүрүүнү каалайсызбы?")) {
      try {
        await deleteJob(job.id);
        onDelete(); // Тизмени жаңылоо үчүн JobList'тен келген функция
      } catch (err) {
        console.error("Өчүрүүдө ката кетти:", err);
        alert("Өчүрүү мүмкүн болгон жок");
      }
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <h4>{job.title}</h4>
        <p className={styles.company}>{job.company}</p>
        <span className={styles.category}>{job.category}</span>
      </div>
      
      <button className={styles.deleteBtn} onClick={handleDelete}>
        Өчүрүү
      </button>
    </div>
  );
}

export default JobCard;