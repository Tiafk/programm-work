import { useState } from "react";
import MyWorks from "./MyWorks/WorkList";


function Works() {

  // Состояние для управления попапом
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Функция для открытия/закрытия попапа
  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  return (
    <div className="container">
      <div className="title">Yo !</div>
      <MyWorks isPopupOpen={isPopupOpen} togglePopup={togglePopup} />
    </div>
  );
}

export default Works;