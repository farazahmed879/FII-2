export const splitPercenteage = (val = "") => {
  return +val?.split("%")?.[0];
};

export const sortObject = (data: any = {}) => {
  const arr: any = [];
  Object.keys(data).map((i: any) => {
    if (i.includes(1)) arr[1 - 1] = { label: i, value: data[i] };
    if (i.includes(5)) arr[5 - 1] = { label: i, value: data[i] };
    if (i.includes(3)) arr[3 - 1] = { label: i, value: data[i] };
    if (i.includes(4)) arr[4 - 1] = { label: i, value: data[i] };
    if (i.includes(2)) arr[2 - 1] = { label: i, value: data[i] };
  });
  // if (!arr.length)
  //   return Object.entries(data).map(([key, value]) => ({
  //     label: key.trim(), // remove extra spaces
  //     value: value == 'Not Captured' ? '0%' : value,
  //   }));

  if (!arr.length)
    return Object.entries(data).map(([key, value]) => ({
      label: key.trim(), // remove extra spaces
      value: value,
    }));

  return arr;
};

export const convertMacroTrendsParam = (param: string) => {
  const simpleString = param?.replace("%20", " ");
  return simpleString;
};

export const toTitleCase = (str: string) => {
  if (!str) {
    return ""; // Handle empty strings
  }

  const words = str.split(" ");
  const capitalizedWords = words.map((word) => {
    if (word.length === 0) {
      return word; // Handle empty words
    }

    return word[0].toUpperCase() + word.slice(1).toLowerCase();
  });

  return capitalizedWords.join(" ");
};

export const replaceStar = (text = "") => {
  const t = text.replace("star_", "");
  return t.replace("S", "Q");
};

export const sufficientHelper = (data: any) => {
  const order = ["Sufficient", "Somewhat sufficient", "Not sufficient"];

  // Check if all expected keys exist
  const hasAllKeys = order.every((key) => key in data);
  if (!hasAllKeys) return data; // return original if not matching expected keys

  // Sort according to order
  const sorted: any = {};
  order.forEach((key) => {
    sorted[key] = data[key];
  });

  return sorted;
};
