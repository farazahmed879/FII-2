import { Item } from "@/types";
import CustomButton from "../CustomButton";

const LocationFilterButton = ({
  data = [],
  selectedId = 1,
  handleClick,
  classNames = "",
  width = "120px",
}: {
  data: Item[];
  selectedId: number;
  handleClick: any;
  classNames: string;
  width?: string;
}) => {

  return (
    <div className={` ${classNames}`}>
      {data?.map((e: Item) => (
        <CustomButton
          text={e.label == "Latam" || e.label == "Mena" ? e.label.toUpperCase() : e.label}
          key={e.value}
          color={selectedId == e.value ? "rgba(145, 198, 72, 1)" : ""}
          onClick={() => handleClick(e)}
          icon={e.icon}
          width={width}
        />
      ))}
    </div>
  );
};
export default LocationFilterButton;
