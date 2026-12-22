import React from 'react'
import { Link } from 'react-router-dom'
import "../css/workcard.css"

export const WorkCard = ({ project }) => {
  return (
    <article className='workcard'>
      <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={project.title} className='work_img'/>

      <div className="work_info">
        <div className={`category ${project.category}`}>{project.category}</div>
        <h3 className='ko work_tit'>{project.title}</h3>
        <p className='summary'>{project.summary}</p>
      
        <Link to={`/project/${project.slug}`} className='detail_btn'>
          <h5>VIEW PROJECT DETAIL</h5>
          <img src={`${import.meta.env.BASE_URL}img/arrow-right.png`} alt="화살표_아이콘" />
        </Link>
      </div>

      
    </article>
  )
}
