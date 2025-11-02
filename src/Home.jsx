import "./App.css";
import Cards from "./components/Cards";

// import required modules

import SideCategories from "./components/Categories";
import HeroSlider from "./components/HeroSlider";
const Home = () => {
  return (
    <>
      <div className="container pt-4">
        <div className="row">
          <div className="col-12 col-lg-3">
            <SideCategories />
          </div>
          <div className="col-12 col-lg-9">
            <HeroSlider />
          </div>
        </div>
        <div className="row mt-4">
          <Cards />
        </div>
      </div>
    </>
  );
};

export default Home;
