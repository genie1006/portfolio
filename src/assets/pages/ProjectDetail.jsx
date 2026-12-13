import React from 'react'
import { Title } from '../conponents/Title'

export const ProjectDetail = () => {
  return (
    <main>
      <Title />
      
      <section id="detail">
        <div className="inner">
          <div className="detail_tit">
            <h4>{category} project</h4>
            <h1>{title}</h1>
            <h3>{summary}</h3>
          </div>
          <div className="detail_info"></div>
          <div className="detail_btn"></div>
        </div>
      </section>
    </main>
  )
}
