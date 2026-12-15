import React from 'react'
import "../css/detailinfo.css"

export const DetailInfo = ({ info }) => {
  return (
    <div className="detail_info">
      {info.map((item) => {
        // content가 비어 있으면 렌더링하지 않음
        if (
          item.content === "" ||
          item.content === null ||
          item.content === undefined ||
          (Array.isArray(item.content) && item.content.length === 0)
        ) {
          return null;
        }

        return (
          <article className={item.className} key={item.title}>
            <h5>{item.title}</h5>

            {Array.isArray(item.content) ? (
              item.className === "keyPoint" ? (
                <ul>
                  {item.content.map((text, index) => (
                    <li key={index}><h4>{text}</h4></li>
                  ))}
                </ul>
              ) : (
                <div className="info_list">
                  {item.content.map((text, index) => (
                    <span key={index}><h4>{text}</h4></span>
                  ))}
                </div>
              )
            ) : (
              <h4>{item.content}</h4>
            )}
          </article>
        );
      })}
    </div>
  );
};