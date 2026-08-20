import NavigatorChildComponent from "@/Components/navigator-child-component/page";
import { API_BASE_URL } from "@/constant";
import { ENDPOINTS } from "@/JSONData";
import { CompassNavigationPageProps } from "@/types";

const CompassNavigationPage = async ({
  params,
}: CompassNavigationPageProps) => {
  const questions: any = await fetch(`${API_BASE_URL}${ENDPOINTS.QUESTIONS}`, {
    headers: {
      Authorization: `Bearer ${process.env.BARRIER_TOKEN}`,
    },
  }).then((res) => res.json());

  const countryData: any = await fetch(
    `${API_BASE_URL}${ENDPOINTS.NAVIGATORCOUNTRY}${params.region}/${params.country}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.BARRIER_TOKEN}`,
      },
    }
  ).then((res: any) => res.json());

  const regions = await fetch(`${API_BASE_URL}/fow/regions`, {
    headers: {
      Authorization: `Bearer ${process.env.BARRIER_TOKEN}`,
    },
  }).then((res) => res.json());

  return (
    <NavigatorChildComponent
      // themeData={[]}
      regions={regions}
      questions={questions}
      isThemePage={false}
      countryData={countryData}
      params={params}
    />
  );
};

export default CompassNavigationPage;

// export async function getServerSideProps(context: any) {
//   const { query } = context;
//   const param1 = query.country;

//   // Perform server-side logic with the query parameters

//   return {
//     props: {
//       param1,
//       // Other data you want to pass to the client-side
//     },
//   };
// }
