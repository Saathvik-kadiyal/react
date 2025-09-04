import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useEffect } from "react";

function App() {
  return( <>
  <MyEnhancedComponent />
  </>)
}

const withDataFetching = (WrappedComponent, apiLink) => {
  return () => {
    const [data, setData] = useState([]);

    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch(apiLink);
          if (!response.ok) {
            throw new Error("Failed to fetch data");
          }
          const result = await response.json();
          setData(result);
        } catch (error) {
          setData(error);
        }
      };
      fetchData();
    }, []);
    return(<WrappedComponent data={data} />)
  };
};

const MyComponent = ({ data }) => {
  
   if(data){
     return (
      <>
        <h1>{data.userId}</h1>
        <p>{data.title}</p>
      </>
    );
   }

};
const MyEnhancedComponent = withDataFetching(
  MyComponent,
  "https://jsonplaceholder.typicode.com/todos/1"
);

export default App;






// README

// 1) Create a HOC prefix with "withDataFetching", pass a wrappedcomponent and link or anything, perform datafetching or and functionality, then return the wrappedcomponent with extra prop or data, <WrappedComponent data={data}/>.
// 2) now the WrappedComponent i.e.., create a component which is used in HOC <Mycomponn> {"use the data in it which came from HOC"}</Mycomponn>.
// 3) Now an EnhancedComponent which uses both and gets the enhancedcomponent withDataFetching(MyComponent,apilink).
// 4) Now use this EnhancedComponent in App or Neariest highlevel component
