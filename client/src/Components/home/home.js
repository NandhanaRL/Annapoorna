import React from "react";
import { Link } from "react-router-dom";

export function Home() {
  return (
   <>
   <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top">
  <div className="container-fluid">
    <Link className="navbar-brand text-primary fs-1" to="/">Annapoorna</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active fw-bolder" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-bolder" to="/viewmenu">View menu</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-bolder" to="/addmenu">Add menu</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link active fw-bolder" aria-current="page" to="/about">About</Link>
        </li>
      </ul>
      <form className="d-flex">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Login</button>
      </form>
    </div>
  </div>
</nav>

<img src="https://www.sreeannapoorna.com/cdn/shop/files/popup-ad.jpg?v=1706877509&width=3840" width="1350" height="500"/>


<div>
  <br/><br/>
   <h2 style={{ marginLeft: "120px" }}>Season's Special</h2>
</div>

<div className="container mt-4">
  <div className="row">
  
    <div className="col-md-4">
      <div className="card" style={{ width: "18rem" }}>
        <img src="https://www.sreeannapoorna.com/cdn/shop/files/Anjeercake250.jpg?v=1713958167&width=1445" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">Anjeer cake</h5>
          <p className="card-text">Rs. 375.00</p>
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card" style={{ width: "18rem" }}>
        <img src="https://www.sreeannapoorna.com/cdn/shop/files/badhammy500.jpg?v=1714040619&width=533" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">Card 2</h5>
          <p className="card-text">This is card two.</p>
        </div>
      </div>
    </div>

  
    <div className="col-md-4">
      <div className="card" style={{ width: "18rem" }}>
        <img src="https://www.sreeannapoorna.com/cdn/shop/files/Anjeerkajucake250.jpg?v=1713957279&width=1445" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">Anjeer Kaju cake</h5>
          <p className="card-text">Rs. 375.00</p>
        </div>
      </div>
    </div>
  </div>
</div>

 <div className="container mt-4">
      <div className="row">
        {/* Card 1 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/AnjeerRoll500.jpg?v=1713957734&width=533" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 1</h5>
              <p className="card-text">This is card one.</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/datesladdu500.jpg?v=1714034481&width=533" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 2</h5>
              <p className="card-text">This is card two.</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/BadhamHalwa.jpg?v=1713956416" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 3</h5>
              <p className="card-text">This is card three.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="container mt-4">
      <div className="row">
        {/* Card 1 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/badhammy250.jpg?v=1714040633&width=1445" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 1</h5>
              <p className="card-text">This is card one.</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/PistaBadhamNutsBurfy.jpg?v=1713947179&width=1920" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 2</h5>
              <p className="card-text">This is card two.</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/pistamy500.jpg?v=1714039969&width=533" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 3</h5>
              <p className="card-text">This is card three.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4">
  <a
    href=""
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: "none", color: "inherit" }}
  >
   
  </a>
</div>
</div>
 <br></br>
   
  <div>
    <br></br>
  <h2 style={{ marginLeft: "120px" }}>Savouries</h2>
  </div>
   <div className="container mt-4">
      <div className="row">
        {/* Card 1 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/AssortedChikki.jpg?v=1754133341" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 1</h5>
              <p className="card-text">This is card one.</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/ChocoBaklava2.jpg?v=1754216407&width=533" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 2</h5>
              <p className="card-text">This is card two.</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/BaklavaPuff2.jpg?v=1754215863&width=533" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 3</h5>
              <p className="card-text">This is card three.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
     <div className="container mt-4">
      <div className="row">
        {/* Card 1 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/BaklavaRoll3.jpg?v=1754216933&width=1445" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 1</h5>
              <p className="card-text">This is card one.</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRan9W5QOjMgF6ikUbMZSjzMHnrwZVeqHs98w&s" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 2</h5>
              <p className="card-text">This is card two.</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card" style={{ width: "18rem" }}>
            <img src="https://www.sreeannapoorna.com/cdn/shop/files/Buttermuruku1.jpg?v=1712902663&width=1920" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Card 3</h5>
              <p className="card-text">This is card three.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
     <br></br>
    <br></br>
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      {/* Newsletter Section */}
      <div
        style={{
          background: "linear-gradient(to bottom, #1e1a4b, #000)",
          color: "white",
          padding: "40px 20px",
        }}
      >
        <h2>Subscribe to our newsletter</h2>
        <p>Be the first to know about our deals.</p>

        <div>
          <input
            type="email"
            placeholder="Email"
            style={{
              padding: "10px",
              borderRadius: "20px",
              border: "none",
              width: "250px",
            }}
          />
          <button
            style={{
              marginLeft: "10px",
              padding: "10px 15px",
              borderRadius: "20px",
              border: "none",
              backgroundColor: "white",
              color: "#1e1a4b",
              cursor: "pointer",
            }}
          >
            →
          </button>
        </div>
      </div>

      {/* Footer Links */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "250px",
          flexWrap: "wrap",
          backgroundColor: "lightgray",
        }}
      >
        <div>
          <h4>Shop</h4>
          <p>Products</p>
          <p>Shipping Policy</p>
          <p>Cancellation / Refund Policy</p>
        </div>

        <div>
          <h4>Company</h4>
          <p>About</p>
          <p>Blogs</p>
        </div>

        <div>
          <h4>Support</h4>
          <p>Contact</p>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
        </div>
      </div>
      
      {/* Bottom Section */}
      <div
  style={{
    color: "#242122ff",
    backgroundColor: "lightgray"
     
  }}
>
  <br></br>
  <hr></hr>
  <p>Copyright © 2025, Sree Annapoorna Sree Gowrishankar Hotels Pvt Ltd</p>
  <p>Website crafted by Lemurian Softwares</p>
</div>
</div>


   </>
  );
}
