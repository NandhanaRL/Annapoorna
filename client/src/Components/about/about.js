import React from "react";

export function About() {
  return (
    <>
      <div className="about-header-container">
        <img
          src="https://www.sreeannapoorna.com/cdn/shop/files/restaurant-header-bg.jpg?v=1696947966&width=1340"
          alt="Header"
          className="about-header-img"
        />
        <h6 className="about-header-text">
          <h3 className="text-center">About the Restaurant</h3>
          Annapoorna from our first branch at RS Puram we have grown all the way
          having upto 19 branches across the city and two sweet stalls one in
          Tirupur and Erode. Over the years Annapoorna has earned the hearts of
          Coimbatorians with the authentic never elsewhere experience of South
          Indian food. Redefinition of Dosa and idli was born with the signature
          Sambar we serve. Our quality and taste makes customers say they are
          proud Annapoorians.
        </h6>
      </div>

      <div className="text-center my-4">
        <h2 className="dining-title">Dining</h2>
      </div>

      <div className="dining-desc-container">
        <p className="dining-description">
          Hospitality is what we are known for the 50 years of presence in
          Coimbatore. We have blended as The Pride of Coimbatore carrying its
          traditional values delivering the same to customers. Annapoorna, more
          than a restaurant our customers see us as their home.
        </p>
      </div>

      <div className="about-flex-section">
        <img
          src="https://www.sreeannapoorna.com/cdn/shop/files/restaurant-slider1.webp?v=1695715726&width=1200"
          alt="Sample"
          className="about-side-img"
        />
        
        <p className="about-flex-text">
          <h4>WE SPREAD LOVE IN THE FORM OF FOOD</h4>
          Annapoorna offers a variety of ambience across all the branches. From
          a traditional vintage wooden chair seating to sophisticated comfort
          seating. Dining at Annapoorna has always been a home feeling for all.
          <br /><br />
          We welcome our customers with a warm heart, giving them a memorable
          dining experience. Every regular customer will be reminded of his or
          her childhood or some memory when he or she is in Annapoorna.
        </p>
      </div>

      {/* Newsletter and Footer remain exactly the same */}
    </>
  );
}
