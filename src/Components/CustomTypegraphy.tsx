import style from "@/styles/style.module.css";
const CustomTypoGraphy = ({ text = "" }: { text?: string }) => {
  return <div className={style.typography}>{text}</div>;
};
export default CustomTypoGraphy