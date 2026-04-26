import React, { useState } from 'react';
import styles from "../styles/JobList.module.css";
import JobCard from '../components/JobCard';

const JobList = ({ jobs = [], onJobDeleted }) => {
  const [loading, setLoading] = useState(false);

  const sortedJobs = [...jobs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (loading) {
    return (
      <div className={styles.loadingWrapper}>
        <p className={styles.loadingText}>Жүктөлүүдө...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Вакансиялар тизмеси</h2>
      
      {sortedJobs.length > 0 ? (
        <div className={styles.listGrid}>
          {sortedJobs.map(job => (
            <JobCard 
              key={job.id}
              job={job} 
              onDelete={onJobDeleted} 
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>Вакансиялар табылган жок</p>
        </div>
      )}
    </div>
  );
};

export default JobList;