// import React from 'react'
// import Navbar from './shared/Navbar'
// import Job from './Job'

// const randomJobs = [1,2,3,4,5,6,7,8,9]

// function Browse() {
//   return (
//     <div className='max-w-7xl mx-auto my-10'>
//         <Navbar/>
//         <div>
//             <h1 className='font-bold text-xl my-6 '>Search Results ({randomJobs.length})</h1>
//             <div className='grid grid-cols-3 gap-4 mt-5'>
//                 {
//                 randomJobs.map((job,index)=> {
//                     return (
//                         <Job/>
//                     )
//                 })
//             }
//             </div>
//         </div>
//     </div>
//   )
// }

// export default Browse

import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import useGetAllJobs from '@/hooks/useGetAllJobs';

// const randomJobs = [1, 2,45];

const Browse = () => {
    useGetAllJobs();
    // const {allJobs} = useSelector(store=>store.job);
   const { allJobs, searchedQuery } = useSelector(store => store.job);

const filteredJobs = allJobs.filter((job) => {

    if (!searchedQuery) return true;

    const query = searchedQuery.toLowerCase();

    return (
        job?.title?.toLowerCase()?.includes(query) ||
        job?.description?.toLowerCase()?.includes(query) ||
        job?.location?.toLowerCase()?.includes(query) ||
        job?.jobType?.toLowerCase()?.includes(query) ||
        job?.requirements?.some((req) =>
            req.toLowerCase().includes(query)
        )
    );
});

    const dispatch = useDispatch();
    useEffect(()=>{
        return ()=>{
            dispatch(setSearchedQuery(""));
        }
    },[])
    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto my-10'>
                <h1 className='font-bold text-xl my-10'>Search Results ({allJobs.length})</h1>
                <div className='grid grid-cols-3 gap-4'>
                    {
                        filteredJobs.map((job) => {
                            return (
                                <Job key={job._id} job={job}/>
                            )
                        })
                    }
                </div>

            </div>
        </div>
    )
}

export default Browse