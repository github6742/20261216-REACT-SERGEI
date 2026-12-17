import { useState, useEffect } from "react";
import { fetchData } from "../helpers/fetchData";

export const useFetchData = (endPoint) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getData = async () => {
    const { data, isLoading } = await fetchData(endPoint);
    setData(data);
    setIsLoading(isLoading);
  };

  useEffect(() => {
    getData();
  }, [endPoint]);

  // useEffect(() => {
  //   fetchData(endPoint).then((res) => {
  //     setData(res.data);
  //     setIsLoading(res.isLoading);
  //   });
  // }, [endPoint]);
  return { data, isLoading };
};
