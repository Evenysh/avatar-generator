import React, { useState, useEffect } from "react";
import Avatar from "./components/Avatar";
import Controls from "./components/Controls";
import SavedAvatars from "./components/SavedAvatars";

function generateRandomAvatar() {
  const bgColors = ["#FFCDD2", "#BBDEFB", "#C8E6C9", "#FFF9C4", "#D1C4E9"];
  const faceColors = ["#FFE0B2", "#FFCC80", "#FFB74D", "#FFE082"];
  const eyeTypes = ["round", "smile", "sleepy"];
  const mouthTypes = ["smile", "sad", "surprised"];
  const accessories = ["none", "glasses", "hat"];

  return {
    id: Date.now() + Math.random(),
    bgColor: bgColors[Math.floor(Math.random() * bgColors.length)],
    faceColor: faceColors[Math.floor(Math.random() * faceColors.length)],
    eyeType: eyeTypes[Math.floor(Math.random() * eyeTypes.length)],
    mouthType: mouthTypes[Math.floor(Math.random() * mouthTypes.length)],
    accessory: accessories[Math.floor(Math.random() * accessories.length)],
  };
}

function App() {
  const [currentAvatar, setCurrentAvatar] = useState(generateRandomAvatar);
  const [savedAvatars, setSavedAvatars] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("saved-avatars");
    if (data) {
      try {
        setSavedAvatars(JSON.parse(data));
      } catch (e) {
        console.error("Ошибка чтения saved-avatars", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("saved-avatars", JSON.stringify(savedAvatars));
  }, [savedAvatars]);

  const handleGenerate = () => {
    setCurrentAvatar(generateRandomAvatar());
  };

  const handleSave = () => {
    setSavedAvatars((prev) => [currentAvatar, ...prev]);
  };

  const handleDelete = (id) => {
    setSavedAvatars((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Avatar Generator</h1>
        <p>Генерация случайных аватаров</p>
      </header>

      <main className="app-content">
        <section className="current-avatar-section">
          <h2>Текущий аватар</h2>
          <Avatar config={currentAvatar} size={220} />
          <Controls onGenerate={handleGenerate} onSave={handleSave} />
        </section>

        <section className="saved-avatars-section">
          <h2>Сохранённые аватары</h2>
          <SavedAvatars avatars={savedAvatars} onDelete={handleDelete} />
        </section>
      </main>
    </div>
  );
}

export default App;
