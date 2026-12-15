import React from 'react'
import { useParams } from 'react-router-dom'
import { Title } from '../conponents/Title'
import { DetailInfo } from '../conponents/DetailInfo'
import projectData from '../../data/projectData'
import "../css/projectdetail.css"

export const ProjectDetail = () => {
  // URL에서 slug 가져오기
  const { slug } = useParams()

  // slug와 일치하는 프로젝트 찾기
  const project = projectData.find(
    (item) => item.slug === slug
  )

  // 해당 프로젝트가 없을 때
  if (!project) {
    return <main>프로젝트를 찾을 수 없습니다.</main>
  }

  const {
    category,
    title,
    summary,
    period,
    role,
    stack,
    overview,
    keyPoints,
    retrospective,
  } = project

  const {
    presentation,
    design,
    github,
    website
  } = project.links

  const info = [
    {
      title: "WORK PERIOD",
      className: "period",
      content: `${project.period.start} ~ ${project.period.end}`
    },
    {
      title: "MY ROLE",
      className: "role",
      content: project.role
    },
    {
      title: "TECH STACK",
      className: "stack",
      content: project.stack
    },
    {
      title: "OVERVIEW",
      className: "overview",
      content: project.overview
    },
    {
      title: "KEY POINT",
      className: "keyPoint",
      content: project.keyPoints
    },
    {
      title: "RETROSPECTIVE",
      className: "retrospective",
      content: project.retrospective
    }
  ]

  return (
    <main>
      <Title />
      
      <section id="detail">
        <div className="inner">
          <div className="detail_tit">
            <h4>{category} PROJECT</h4>
            <h1>{title}</h1>
            <h3>{summary}</h3>
          </div>

          <DetailInfo info={info} />

          <div className="detail_btn">
            <div className="btn_list">
              {presentation && (
                <a
                  href={`${import.meta.env.BASE_URL}${presentation.replace(/^\//, "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h5>PRESENTATION</h5>
                </a>
              )}

              {/* {design && (
                <a
                  href={`${import.meta.env.BASE_URL}${design.replace(/^\//, "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h5>DESIGN</h5>
                </a>
              )} */}

              {design && (
                <a
                  href={
                    design.startsWith("http")
                      ? design
                      : `${import.meta.env.BASE_URL}${design.replace(/^\//, "")}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h5>DESIGN</h5>
                </a>
              )}

              <a href={github} target="_blank" rel="noreferrer">
                <h5>GITHUB</h5>
              </a>
            </div>
            <a href={website} className="website" target="_blank" rel="noreferrer">
              <h5>WEBSITE</h5>
              <img
                src={`${import.meta.env.BASE_URL}img/visit.png`}
                alt="웹사이트 이동"
              />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
