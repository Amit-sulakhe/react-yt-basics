import React from 'react'
import { Bookmark } from 'lucide-react'
import Card from './components/Card'

const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "5 days ago",
      tags: {
        jobType: "Full-time",
        level: "Senior"
      },
      payPerHour: "₹3,500/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "2 days ago",
      tags: {
        jobType: "Part-time",
        level: "Junior"
      },
      payPerHour: "₹1,800/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "1 day ago",
      tags: {
        jobType: "Full-time",
        level: "Mid-Level"
      },
      payPerHour: "₹2,500/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "7 days ago",
      tags: {
        jobType: "Full-time",
        level: "Senior"
      },
      payPerHour: "₹4,200/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "3 days ago",
      tags: {
        jobType: "Part-time",
        level: "Intern"
      },
      payPerHour: "₹1,200/hr",
      location: "Mumbai, India"
    }
  ];
  
  return (
    <div className='parent'>
      {
      jobOpenings.map(function(jobOpening, index) {
       return <Card key={index} job={jobOpening} />;
      })}
    </div>
  )
}

export default App
