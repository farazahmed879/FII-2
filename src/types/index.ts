/* Api Responses */
export type ResponseObject<T> = {
  status: boolean;
  data: T;
  message: string;
};

export type AuthData = {
  token: string;
  name: string;
  email: string;
  phone: string | null;
};

export type InsightTypes = {
  value: string;
  text?: string;
};

export type FutureOfWorkTypes = {
  id: number | string;
  title: string;
  text?: string;
  icon?: any;
};

export interface Item {
  value: any;
  label: string;
  icon?: any;
  region?: any;
}

export interface Report {
  value: string;
  label: string;
  icon: string;
  text: string;
  link: string;
}

export interface TabProps {
  key: string | number;
  label: string;
  content: any;
  child?: any;
}

export interface RadioButtonListProps {
  options: { label: string; value: string }[];
  onChange?: any;
  value?: string;
}

export interface ButtonTypeProps {
  text: string;
  icon?: any;
  color?: string;
  onClick?: any;
  textColor?: string;
  margin?: number;
  width?: string;
}

export interface ProgressBarProps {
  text: string;
  icon?: any;
  value: number;
  mainWidth?: string;
  filterValue?: number;
}

export interface MultipleProgressBarProps {
  text?: string;
  icon?: any;
  data: any;
  mainWidth?: string;
  isThemePage?: boolean;
}

export interface AccordionTypes {
  key?: string | number;
  title?: string;
  content: any;
  icon?: any;
}
export interface GraphSectionProp {
  isPriorityPage: boolean;
  selectedTrendData: any[];
  selectedQuestionData: any;
  selectedAnswer: Item;
  locationFilterValue: Item;
}

export interface SelectedQuestionType {
  answersAvailable: string;
  data: any;
  gradientAvailable: string;
  footnote?: string;
}

export interface PriorityType {
  Country: Location;
  Position: Location;
  Sector: Location;
}

export interface Location {
  "Macro Trends": any;
  "Tech adoption": any;
  "Workforce and skills": any;
  Youth: any;
}

export interface CheckboxListProps {
  items: Item[];
  handleChange: (item: string) => void;
  checkedItems: string[];
  selectAll: any;
}

export type CompassNavigationPageProps = {
  params: {
    country: string;
    region: string;
    theme: string;
  };
};

export type InsightCardData = {
  value: string;
  title: string;
  des: string;
  region: string;
  percentages: InsightTypes[];
  icon: React.ReactNode;
};
