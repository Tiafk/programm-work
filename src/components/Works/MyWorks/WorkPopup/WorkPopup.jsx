import { useState } from "react";
import AddBtn from "./AddBtn/AddBtn";
import CreateBtn from "./BtnCreate/CreateBtn";
import CreateInput from "./InputCreate/CreateInput";

function WorkPopup({ isPopupOpen, togglePopup, addNewWork }) {
  const [title, setTitle] = useState("");
  const [linkWork, setLinkWork] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);

      // Создаем превью изображения
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !linkWork.trim()) {
      alert("Пожалуйста, заполните все поля");
      return;
    }

    // Создаем новый проект
    const newWork = {
      title: title.trim(),
      url: linkWork.trim(),
      image: imagePreview || "default-image-path.svg" // или используйте дефолтное изображение
    };

    // Добавляем новый проект
    if (addNewWork) {
      addNewWork(newWork);
    }

    // Очищаем форму
    setTitle("");
    setLinkWork("");
    setImage(null);
    setImagePreview(null);

    // Закрываем попап
    if (togglePopup) {
      togglePopup();
    }
  };

  const handleClose = () => {
    if (togglePopup) {
      togglePopup();
    }
  };

  return (
    <div className={`popup-wrapper ${isPopupOpen ? 'active' : ''}`}>
      <form className="popup-content" onSubmit={handleSubmit}>
        <div className="popup-header">
          <h2>Создать новую работу</h2>
          <button
            type="button"
            className="close-btn"
            onClick={handleClose}
            aria-label="Закрыть"
          >
            ×
          </button>
        </div>

        <div className="form-group">
          <label htmlFor="title" className="text">Название:</label>
          <CreateInput
            id="title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            type="text"
            placeholder="Введите название проекта"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="image" className="text">Изображение:</label>
          <div className="image-upload">
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
            <AddBtn
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('image').click();
              }}
            >
              {image ? 'Изменить файл' : 'Выберите файл'}
            </AddBtn>
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Предпросмотр" />
                <p>{image.name}</p>
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="url" className="text">URL:</label>
          <CreateInput
            id="url"
            value={linkWork}
            onChange={e => setLinkWork(e.target.value)}
            type="url"
            placeholder="https://example.com"
            required
          />
        </div>

        <div className="popup-buttons">
          <CreateBtn type="submit">Создать</CreateBtn>
          <button
            type="button"
            className="cancel-btn create"
            onClick={handleClose}
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}

export default WorkPopup;