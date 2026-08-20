import style from "@/styles/style.module.css";
import CustomCard from "./CustomCard";
import CustomImage from "./CustomImage";
const NavigatorCard = ({ icon = "", title = "", text = "" }: any) => {
  return (
    <CustomCard isShadowedBox={false} styles={{ height: "300px", padding: '20px' }}>
      <>
        <div className="icon-section">
          <CustomImage src={icon} height={44} width={44} />
        </div>
        <div className={style.marginTop40} style={{ marginTop: "40%" }}>
          <h5 className="card-title">
            <b>{title}</b>
          </h5>
          <p className="card-text mt-3">{text}</p>
        </div>
      </>
    </CustomCard>
  );
};

export default NavigatorCard;
