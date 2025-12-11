import React from "react";

function Avatar({ config, size = 180 }) {
  const { bgColor, faceColor, eyeType, mouthType, accessory } = config;

  const center = size / 2;
  const faceRadius = size * 0.28;
  const eyeOffsetX = size * 0.12;
  const eyeOffsetY = size * 0.06;
  const eyeRadius = size * 0.035;
  const mouthWidth = size * 0.18;
  const mouthY = center + size * 0.06;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill={bgColor} rx={20} />

      <circle cx={center} cy={center} r={faceRadius} fill={faceColor} />

      {/* ГЛАЗА */}
      {eyeType === "round" && (
        <>
          <circle cx={center - eyeOffsetX} cy={center - eyeOffsetY} r={eyeRadius} fill="#000" />
          <circle cx={center + eyeOffsetX} cy={center - eyeOffsetY} r={eyeRadius} fill="#000" />
        </>
      )}

      {eyeType === "smile" && (
        <>
          <path
            d={`M ${center - eyeOffsetX - eyeRadius} ${center - eyeOffsetY}
                Q ${center - eyeOffsetX} ${center - eyeOffsetY - eyeRadius}
                  ${center - eyeOffsetX + eyeRadius} ${center - eyeOffsetY}`}
            stroke="#000"
            strokeWidth={2}
            fill="none"
          />
          <path
            d={`M ${center + eyeOffsetX - eyeRadius} ${center - eyeOffsetY}
                Q ${center + eyeOffsetX} ${center - eyeOffsetY - eyeRadius}
                  ${center + eyeOffsetX + eyeRadius} ${center - eyeOffsetY}`}
            stroke="#000"
            strokeWidth={2}
            fill="none"
          />
        </>
      )}

      {eyeType === "sleepy" && (
        <>
          <line
            x1={center - eyeOffsetX - eyeRadius}
            y1={center - eyeOffsetY}
            x2={center - eyeOffsetX + eyeRadius}
            y2={center - eyeOffsetY}
            stroke="#000"
            strokeWidth={2}
          />
          <line
            x1={center + eyeOffsetX - eyeRadius}
            y1={center - eyeOffsetY}
            x2={center + eyeOffsetX + eyeRadius}
            y2={center - eyeOffsetY}
            stroke="#000"
            strokeWidth={2}
          />
        </>
      )}

      {/* РОТ */}
      {mouthType === "smile" && (
        <path
          d={`M ${center - mouthWidth} ${mouthY}
              Q ${center} ${mouthY + size * 0.06}
                ${center + mouthWidth} ${mouthY}`}
          stroke="#000"
          strokeWidth={3}
          fill="none"
        />
      )}

      {mouthType === "sad" && (
        <path
          d={`M ${center - mouthWidth} ${mouthY + size * 0.04}
              Q ${center} ${mouthY - size * 0.02}
                ${center + mouthWidth} ${mouthY + size * 0.04}`}
          stroke="#000"
          strokeWidth={3}
          fill="none"
        />
      )}

      {mouthType === "surprised" && (
        <circle
          cx={center}
          cy={mouthY + size * 0.02}
          r={size * 0.04}
          stroke="#000"
          strokeWidth={3}
          fill="none"
        />
      )}

      {/* АКСЕССУАРЫ */}
      {accessory === "glasses" && (
        <>
          <circle
            cx={center - eyeOffsetX}
            cy={center - eyeOffsetY}
            r={eyeRadius + 6}
            stroke="#000"
            strokeWidth={2}
            fill="none"
          />
          <circle
            cx={center + eyeOffsetX}
            cy={center - eyeOffsetY}
            r={eyeRadius + 6}
            stroke="#000"
            strokeWidth={2}
            fill="none"
          />
          <line
            x1={center - eyeOffsetX + eyeRadius + 6}
            y1={center - eyeOffsetY}
            x2={center + eyeOffsetX - eyeRadius - 6}
            y2={center - eyeOffsetY}
            stroke="#000"
            strokeWidth={2}
          />
        </>
      )}

      {accessory === "hat" && (
        <>
          <rect
            x={center - faceRadius * 0.8}
            y={center - faceRadius * 1.1}
            width={faceRadius * 1.6}
            height={faceRadius * 0.7}
            fill="#424242"
            rx={8}
          />
          <rect
            x={center - faceRadius}
            y={center - faceRadius * 0.7}
            width={faceRadius * 2}
            height={faceRadius * 0.2}
            fill="#212121"
            rx={6}
          />
        </>
      )}
    </svg>
  );
}

export default Avatar;
