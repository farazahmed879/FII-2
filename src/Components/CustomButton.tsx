import { ButtonTypeProps } from "@/types";
import styles from "@/styles/style.module.css";
const CustomButton = ({
  text = "",
  icon = "",
  color = "",
  onClick,
  textColor = "white",
  margin = 1,
  width = "Hug (120.84px)",
}: ButtonTypeProps) => {
  const style = {
    border: "1px solid #C7CDBF",
    margin: margin,
    borderRadius: "50px",
    padding: "5px",
    width: width,
    backgroundColor: color,
    color: `${color && textColor}`,
    height: "48px",
  };
  return (
    <button
      type="button"
      className="btn"
      style={{ ...style }}
      onClick={onClick}
    >
      {icon && <span>{icon}</span>}{" "}
      <span style={{ fontSize: "12px", fontWeight: 600 }}>{text}</span>
    </button>
  );
};
export default CustomButton;
