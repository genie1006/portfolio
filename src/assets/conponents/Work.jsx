import React from 'react'
import { WorkCard } from './WorkCard'
import projectData from '../../data/projectData'
import "../css/work.css"

export const Work = () => {
  const bestProjects = [...projectData]
  // ... : 새로운 배열에 복사
    .filter((project) => project.featured === true)
    .sort((a, b) =>
      new Date(b.period.start) - new Date(a.period.start)
    )
    .slice(0, 3)

  return (
    <section id='work'>
      <div className="inner">
        <h4 className='en'>MY PROJECT</h4>

        <section className='work_list'>
          {bestProjects.map((project) => (
            <WorkCard
              key={project.id}
              project={project}
            />
          ))}
        </section>
      </div>
    </section>
  )
}
