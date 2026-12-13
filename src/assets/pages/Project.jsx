import React, { useState } from 'react'
import { Title } from '../conponents/Title'
import { WorkCard } from '../conponents/WorkCard';
import "../css/project.css"
import projectData from '../../data/projectData';

export const Project = () => {
  const [sortOpen, setSortOpen] = useState(false);
  const [sortType, setSortType] = useState("최신순");
  const [category, setCategory] = useState("ALL");

  // 카테고리별 프로젝트 개수
  const allCount = projectData.length;

  const personalCount = projectData.filter(
    (project) => project.category === "PERSONAL"
  ).length;

  const teamCount = projectData.filter(
    (project) => project.category === "TEAM"
  ).length;

  // 카테고리 필터링
  const filteredProjects = projectData.filter((project) => {
    if (category === "ALL") return true;

    return project.category === category;
  });

  // 프로젝트 정렬
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    // sort()는 배열 안에 있는 두 개의 값을 비교 후 결과에 따라 순서를 바꿈

    // 종료 날짜 기준 최신순
    const dateSort = new Date(b.period.end) - new Date(a.period.end);
    // new Date() : 날짜 문자열을 날짜 객체로 변환
    // b - a로 계산하면 날짜가 최근인 프로젝트가 앞으로 옴
    // 음수(-) : a를 b보다 앞에 배치
    // 양수(+) : b를 a보다 앞에 배치
    // 0 : 순서를 유지

    // 추천순일 경우
    if (sortType === "추천순") {

      // 추천 프로젝트를 먼저 배치
      const featuredSort = Number(b.featured === true) - Number(a.featured === true);
      // true와 false를 숫자로 바꿔서 비교
      // true = 1
      // false = 0

      // 추천 여부가 같으면 최신순
      return featuredSort || dateSort;
      // || OR 연산자 : 왼쪽 값이 참으로 판단되면 왼쪽을 선택, 그렇지 않으면 오른쪽을 선택
      // if (featuredSort !== 0) {
      //   return featuredSort;
      // } else {
      //   return dateSort;
      // }
    }

    // 최신순일 경우
    return dateSort;
  });
  return (
    <main>
      <Title />

      <div className="inner">
        <div className="array">
          <div className="array_cate">
            <button
              className={`category all ${category === "ALL" ? "active" : ""}`}
              onClick={() => setCategory("ALL")}
            >
              ALL <span>{allCount}</span>
            </button>
            <button
              className={`category personal ${category === "PERSONAL" ? "active" : ""}`}
              onClick={() => setCategory("PERSONAL")}
            >
              PERSONAL <span>{personalCount}</span>
            </button>
            <button
              className={`category team ${category === "TEAM" ? "active" : ""}`}
              onClick={() => setCategory("TEAM")}
            >
              TEAM <span>{teamCount}</span>
            </button>
          </div>

          <div className="array_order">
            <button 
              className="order_btn"
              onClick={()=>setSortOpen(!sortOpen)}
            >
              {sortType}
              <span className={`arrow ${sortOpen ? "open" : ""}`}></span>
            </button>

            {sortOpen && (
              <ul className="order_list">
                <li>
                  <button onClick={() => {
                    setSortType("추천순");
                    setSortOpen(false);
                  }}>
                    추천순
                  </button>
                </li>
                <li>
                  <button onClick={() => {
                    setSortType("최신순");
                    setSortOpen(false);
                  }}>
                    최신순
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
        
        <div className="works">
          {sortedProjects.map((project) => (
            <WorkCard 
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
