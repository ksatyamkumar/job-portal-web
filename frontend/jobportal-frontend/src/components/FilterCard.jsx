// import React from "react";
// import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
// import { Label } from "./ui/label";

// const filterData = [
//   {
//     filterType: "Location",
//     array: ["Delhi", "Banglore", "Hyderabad", "pune", "Mumbai"],
//   },
//   {
//     filterType: "Industry",
//     array: [
//       "Frontend Developer",
//       "Backend Developer",
//       "FullStack Developer",
//       "Data Science",
//     ],
//   },
//   {
//     filterType: "Salary",
//     array: ["0-40k", "50k-1Lakh", "1Lakh to 5Lakh"],
//   },
// ];

// function FilterCard() {

//   return (
//     <div className="w-full bg-white p-3 rounded-md">
//       <h1 className="font-bold text-lg">Filter Jobs</h1>
//       <hr className="mt-3 " />
//       <RadioGroup>
//         {filterData.map((data, index) => (
//           <div>
//             <h1 className="font-bold text-lg">{data.filterType}</h1>
//             {data.array.map((item, index) => {
//               return (
//                 <div className="flex items-center space-x-2 my-2">
//                   <RadioGroupItem value={item} />
//                   <Label>{item}</Label>
//                 </div>
//               );
//             })}
//           </div>
//         ))}
//       </RadioGroup>
//     </div>
//   );
// }

// export default FilterCard;

import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: ["Frontend", "Backend", "FullStack", "MERN"],
  },
  {
  filterType: "Salary",
  array: ["40000", "70000", "100000"]
}
];



const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();
  const changeHandler = (value) => {
    setSelectedValue(value);
  };
  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue, dispatch]);
  return (
    <div className="w-full bg-white p-3 rounded-md">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3" />
      <RadioGroup value={selectedValue} onValueChange={changeHandler}>
        {filterData.map((data, index) => (
          <div key={index}>
            <h1 className="font-bold text-lg">{data.filterType}</h1>
            {data.array.map((item, idx) => {
              const itemId = `id${index}-${idx}`;
              return (
                // <div className='flex items-center space-x-2 my-2'>
                <div key={itemId} className="flex items-center space-x-2 my-2">
                  {/* <RadioGroupItem value={item} id={itemId} /> */}
                  <RadioGroupItem
                    value={item}
                    id={itemId}
                    className="border border-gray-500"
                  />
                  <Label htmlFor={itemId}>{item}</Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;
