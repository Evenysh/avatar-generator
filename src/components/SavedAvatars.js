import React from "react";
import Avatar from "./Avatar";

function SavedAvatars({ avatars, onDelete }) {
  if (avatars.length === 0) {
    return <p className="empty-text">Нет сохранённых аватаров.</p>;
  }

  return (
    <div className="saved-grid">
      {avatars.map((a) => (
        <div key={a.id} className="saved-card">
          <Avatar config={a} size={120} />

          <button className="btn delete" onClick={() => onDelete(a.id)}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}

export default SavedAvatars;
