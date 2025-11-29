import React from 'react';
import { Bookmark } from 'lucide-react';

const Card = ({ job }) => {
  return (
    <div className='card-wrapper'>
    <div className="card">
      <div className="top">
        <img src={job.brandLogo} alt={job.companyName} />
        <button>Save <Bookmark size={10} /></button>
      </div>
       <div className="center">
        <h3>{job.companyName}</h3> <span>{job.datePosted}</span>
        <h2>{job.title}</h2>
        <div className='tag'>
          <h4>{job.tags.jobType}</h4>
          <h4>{job.tags.level}</h4>
        </div>
       </div>
       <div className="bottom">
          <div>
            <h3>{job.payPerHour}</h3>
            <p>{job.location}</p>
          </div>
          <button>Apply Now</button>
       </div>
    </div>
  </div>
  )
}

export default Card
