import style from "@/styles/style.module.css";
const CustomCard = ({
  children,
  styles = {},
  isShadowedBox = false,
  header,
}: {
  children: any;
  styles?: any;
  isShadowedBox?: boolean;
  header?: any;
}) => {
  return (
    <div
      className={`card mt-1 ${isShadowedBox && style.shadowedBox}`}
      style={{ borderRadius: 10, ...styles  }}
    >
      {header}
      <div className="card-body">{children}</div>
    </div>
  );
};
export default CustomCard;
