import "./App.css";
import Logo from "/vite.svg";

const Header = () => {
  return (
    <div className="header-container">
      <div className="logo-container">
        <img src={Logo} alt="logo" />
      </div>
      <div className="nav-container">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact US</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const Card = () => {
  return (
    <div>
      <div className="img-container">
        <img
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/5/8/db84c69c-280c-4f59-a8d5-d49a13c68dcb_363b7525-0825-49cb-908d-442f10aa1e86.JPG"
          alt="res-image"
          width={200}
        ></img>
      </div>
      <div>
        <h2>Mahek Biryani</h2>
        <h3>$175</h3>
        <h4>Cheese Dip, Jalapenos Dip</h4>
      </div>
    </div>
  );
};

const Body = () => {
  return (
    <div className="body-container">
      <div className="search-container">Search</div>
      <div className="card-container">
        <div className="cards">
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <>
      <div>
        <Header />
        <Body />
      </div>
    </>
  );
}

export default App;
