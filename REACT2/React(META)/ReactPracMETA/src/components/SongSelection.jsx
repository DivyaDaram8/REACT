import React, { useRef } from "react";

function SongSelection() {
  // 🔁 Normal instance for bird1
  const bird1 = new Audio(
    "https://upload.wikimedia.org/wikipedia/commons/9/9b/Hydroprogne_caspia_-_Caspian_Tern_XC432679.mp3"
  );

  // ✅ useRef instance for bird2
  const bird2Ref = useRef(
    new Audio(
      "https://upload.wikimedia.org/wikipedia/commons/b/b5/Hydroprogne_caspia_-_Caspian_Tern_XC432881.mp3"
    )
  );

  // bird1 handlers
  const playBird1 = () => bird1.play();
  const pauseBird1 = () => bird1.pause();
  const changeVolume1 = (e) => {
    bird1.volume = e.target.value;
  };

  // bird2 handlers
  const playBird2 = () => bird2Ref.current.play();
  const pauseBird2 = () => bird2Ref.current.pause();
  const changeVolume2 = (e) => {
    bird2Ref.current.volume = e.target.value;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Caspian Tern 1 (Normal)</h2>
      <button onClick={playBird1}>▶️ Play</button>
      <button onClick={pauseBird1}>⏸️ Pause</button>
      <div style={{ marginTop: "10px" }}>
        <label>Volume: </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          defaultValue="1"
          onChange={changeVolume1}
        />
      </div>

      <hr style={{ margin: "40px auto", width: "50%" }} />

      <h2>Caspian Tern 2 (useRef)</h2>
      <button onClick={playBird2}>▶️ Play</button>
      <button onClick={pauseBird2}>⏸️ Pause</button>
      <div style={{ marginTop: "10px" }}>
        <label>Volume: </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          defaultValue="1"
          onChange={changeVolume2}
        />
      </div>
    </div>
  );
}

export default SongSelection;
