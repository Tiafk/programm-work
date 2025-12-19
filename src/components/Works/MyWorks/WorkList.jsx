import { useState } from "react";
import Warlay from "../../../pichers/Warplay.svg";
import Vanlav from "../../../pichers/p.jpg";
import Wealthfront from "../../../pichers/Wealthfront.svg";
import MarketSlider from "../../../pichers/market-slider.svg";
import NewWork from "./NewWork/NewWork";
import MyComponent from "./CreateWork/MyComponent";
import WorkPopup from "./WorkPopup/WorkPopup";


function MyWorks({ togglePopup, isPopupOpen }) {

  const [works, setWorks] = useState([
    { title: 'WarplayCloud', url: 'https://tiafk.github.io/Warplaycloud/', image: Warlay },
    { title: 'Slider from market', url: 'https://tiafk.github.io/test47-slider/', image: MarketSlider },
    { title: 'Wealthfront', url: 'https://tiafk.github.io/Wealthffront/', image: Wealthfront },
    { title: 'Vanlav', url: 'https://tiafk.github.io/VANILAV/', image: Vanlav },
  ])

  const addNewWork = (newWork) => {
    setWorks([...works, newWork]);
  };

  return (
    <div className="work-list">
      <WorkPopup
        isPopupOpen={isPopupOpen}
        togglePopup={togglePopup}
        addNewWork={addNewWork}
      />
      <MyComponent togglePopup={togglePopup} />
      {works.map((work) => (
        <NewWork work={work} key={''} />
      ))}
    </div>
  );
}

export default MyWorks;