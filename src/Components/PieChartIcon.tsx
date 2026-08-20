type PieChartIconProps = {
  value: number;
  size?: number;
};

export default function PieChartIcon({
  value = 1,
  size = 100,
}: PieChartIconProps) {
  if (value > 100) value = 100;
  if (value < 0) value = 0;

  const colors = [
    "#FA7F14", // low - red
    "#FADB14",
    "#F5F111",
    "#B6D215",
    "#5BD215", // high - green
  ];

  let color = colors[0];

  if (value < 45) color = colors[0];
  else if (value < 50) color = colors[1];
  else if (value < 65) color = colors[2];
  else if (value < 75) color = colors[3];
  else color = colors[4];

  return (
    <div
      style={{
        width: size,
        height: size,
        padding: "10px",
        backgroundColor: color,
        borderRadius: "50%",
        transform: "rotate(90deg)",
      }}
      className="d-flex justify-content-center align-items-center"
    >
      <svg height={size - 32} width={size - 32} viewBox="0 0 20 20">
        <circle
          r="5"
          cx="10"
          cy="10"
          fill="transparent"
          stroke="white"
          strokeWidth="10"
          strokeDasharray="31.4"
          strokeDashoffset={`${31.4 - (value * 31.4) / 100}`}
          transform="rotate(-90) translate(-20)"
        />
      </svg>
    </div>
  );
}
