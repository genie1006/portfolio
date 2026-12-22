import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import "../css/header.css"

export const Header = () => {
  const location = useLocation();
  // useLocation() : 현재 URL의 경로와 해시 정보 가져오기

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);

      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        // scrollIntoView : 해당 요소가 화면에 보이도록 스크롤
      }
    }
  }, [location]);
  // , [location] : URL이 변경될 때 마다 실행
  return (
    <header id='header'>
      <div className="inner clearfix">
        <h2 className='logo'>
          <Link to="/">JINHEE</Link>
        </h2>

        <nav className='nav'>
          <ul className='clearfix'>
            <li>
              <Link to="/project">
                <h5>PROJECT</h5>
              </Link>
            </li>
            <li>
              <Link to="/#info">
                <h5>ABOUT</h5>
              </Link>
            </li>
            <li>
              <Link to="/#footer">
                <h5>CONTACT</h5>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
