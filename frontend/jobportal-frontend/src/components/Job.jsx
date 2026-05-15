// import React from 'react'
// import { Button } from './ui/button'
// import { Bookmark } from 'lucide-react'
// import { Avatar, AvatarImage } from './ui/avatar'
// import { Badge } from './ui/badge'
// import { useNavigate } from 'react-router-dom'

// function Job() {
//     const navigate= useNavigate()
//     const jobId=sdfgh


//   return (
//     <div className='p-5 rounded-md shadow-xl bg-white border border-gray-100'>
//         <div className='flex items-center justify-between'>
//             <p className='text-sm text-gray-600'>2 days ago</p>
//         <Button variant='outline' className="rounded-full" size='icon'>
//             <Bookmark/>
//         </Button>
//         </div>
        

//         <div className='flex items-center gap-2 my-2'>
//             <Button>
//             <Avatar>
//                 <AvatarImage src="data:image/jpeg;base64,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"/>
//             </Avatar>
//         </Button>
//         <div>
//             <h1 className='font-medium text-lg '>Company Name</h1>
//             <p className='text-sm text-gray-500'>India</p>
//         </div>
//         </div>

//         <div>
//             <h1 className='font-bold text-lg my-2'>Title</h1>
//             <p className='text-sm text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quos libero voluptatum error ab veritatis similique iure ex aliquid natus.</p>
//         </div>

//         <div className='flex items-center gap-2 mt-4'>
//                         <Badge className="text-blue-700 font-bold" variant='ghost'>12 Positon</Badge>
//             <Badge className="text-[#F83002] font-bold" variant='ghost'>Part Time</Badge>
//             <Badge className="text-[#7209b7] font-bold" variant='ghost'>24LPA</Badge>
//         </div>

//         <div className=' flex items-center gap-4 mt-4'>
//             <Button  onClick={()=> navigate(`/description/${jobId}`)} variant='outline' >Details</Button>
//             <Button className="bg-[#9011e5]">Save for Later</Button>
//         </div>
//     </div>
//   )
// }

// export default Job

import React from 'react'
import { Button } from './ui/button'
import { Bookmark } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const Job = ({job}) => {
    const navigate = useNavigate();
    // const jobId = "lsekdhjgdsnfvsdkjf";

    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const timeDifference = currentTime - createdAt;
        return Math.floor(timeDifference/(1000*24*60*60));
    }
    
    return (
        <div className='p-5 rounded-md shadow-xl bg-white border border-gray-100'>
            <div className='flex items-center justify-between'>
                <p className='text-sm text-gray-500'>{daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}</p>
                <Button variant="outline" className="rounded-full" size="icon"><Bookmark /></Button>
            </div>

            <div className='flex items-center gap-2 my-2'>
                <Button className="p-6" variant="outline" size="icon">
                    <Avatar>
                        <AvatarImage src={job?.company?.logo} />
                    </Avatar>
                </Button>
                <div>
                    <h1 className='font-medium text-lg'>{job?.company?.name}</h1>
                    <p className='text-sm text-gray-500'>India</p>
                </div>
            </div>

            <div>
                <h1 className='font-bold text-lg my-2'>{job?.title}</h1>
                <p className='text-sm text-gray-600'>{job?.description}</p>
            </div>
            <div className='flex items-center gap-2 mt-4'>
                <Badge className={'text-blue-700 font-bold'} variant="ghost">{job?.position} Positions</Badge>
                <Badge className={'text-[#F83002] font-bold'} variant="ghost">{job?.jobType}</Badge>
                <Badge className={'text-[#7209b7] font-bold'} variant="ghost">{job?.salary}LPA</Badge>
            </div>
            <div className='flex items-center gap-4 mt-4'>
                <Button onClick={()=> navigate(`/description/${job?._id}`)} variant="outline">Details</Button>
                <Button className="bg-[#7209b7]">Save For Later</Button>
            </div>
        </div>
    )
}

export default Job