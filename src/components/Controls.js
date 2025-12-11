import React from "react";

function Controls({ onGenerate, onSave }) {
  return (
    <div className="controls">
      <button className="btn primary" onClick={onGenerate}>
        Сгенерировать
      </button>

      <button className="btn secondary" onClick={onSave}>
        Сохранить
      </button>
    </div>
  );
}

export default Controls;
