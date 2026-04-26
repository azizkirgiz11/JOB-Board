import React, { useState, useEffect } from "react";
import styles from "../styles/JobFilter.module.css";

function JobFilter({ jobs, setFilteredJobs }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // JobForm менен бирдей категориялар тизмеси
  const categories = [
    "IT", 
    "Design", 
    "Marketing", 
    "Finance", 
    "Medicine", 
    "Education", 
    "Sales", 
    "Construction", 
    "Tourism"
  ];

  useEffect(() => {
    let filtered = [...jobs];

    // Издөө логикасы
    if (search) {
      filtered = filtered.filter((job) =>
        job.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Категория логикасы
    if (category !== "All") {
      filtered = filtered.filter((job) => job.category === category);
    }

    setFilteredJobs(filtered);
  }, [search, category, jobs, setFilteredJobs]);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Издөө жана фильтр</h3>

      <div className={styles.filterGroup}>
        <input
          type="text"
          className={styles.input}
          placeholder="Издөө..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select 
          className={styles.select}
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">Баары</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default JobFilter;