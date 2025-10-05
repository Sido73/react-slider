import React, { useState, useEffect } from 'react';
// Тимчасово закоментуйте цей рядок, поки не встановите react-icons
// import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import data from './data';
import './index.css';

function App() {
  const [people, setPeople] = useState(data);
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex(index === people.length - 1 ? 0 : index + 1);
  };

  const prevSlide = () => {
    setIndex(index === 0 ? people.length - 1 : index - 1);
  };

  useEffect(() => {
    const slider = setInterval(() => {
      setIndex(index === people.length - 1 ? 0 : index + 1);
    }, 2000);
    
    return () => clearInterval(slider);
  }, [index, people.length]);

  return (
    <section className="section">
      <div className="title">
        <h2>Слайдер</h2>
      </div>
      <div className="section-center">
        {people.map((person, personIndex) => {
          let position = 'nextSlide';
          
          if (personIndex === index) {
            position = 'activeSlide';
          }
          if (
            personIndex === index - 1 ||
            (index === 0 && personIndex === people.length - 1)
          ) {
            position = 'lastSlide';
          }

          return (
            <article className={position} key={person.id}>
              <img src={person.image} alt={person.name} className="person-img" />
              <h4>{person.name}</h4>
              <p className="title">{person.title}</p>
              <p className="text">{person.quote}</p>
            </article>
          );
        })}
        {/* Тимчасово замініть іконки на текст */}
        <button className="prev" onClick={prevSlide}>
          ← {/* Замість <FiChevronLeft /> */}
        </button>
        <button className="next" onClick={nextSlide}>
          → {/* Замість <FiChevronRight /> */}
        </button>
      </div>
    </section>
  );
}

export default App;