// import React from "react";
// import Navbar from "./shared/Navbar";
// import { Avatar, AvatarImage } from "./ui/avatar";
// import { Button } from "./ui/button";
// import { Badge, Contact, Mail, Pen } from "lucide-react";
// import { Label } from "@/components/ui/label";

// const skills = [
//   "HTML",
//   "CSS",
//   "JavaScript",
//   "React",
//   "MongoDB",
//   "NodeJs",
//   "ExpressJs",
// ];

// function Profile() {
//   return (
//     <div>
//       <Navbar />
//       <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8">
//         <div className="flex justify-between">
//           <div className="flex items-center gap-4">
//             <Avatar className="h-24 w-24">
//               <AvatarImage
//                 src="https://static.vecteezy.com/system/resources/thumbnails/032/176/191/small_2x/business-avatar-profile-black-icon-man-of-user-symbol-in-trendy-flat-style-isolated-on-male-profile-people-diverse-face-for-social-network-or-web-vector.jpg"
//                 alt="profile pic"
//               />
//             </Avatar>
//             <div>
//               <h1 className="font-medium text-xl">Full Name</h1>
//               <p>
//                 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat
//                 sunt quaerat quam a!
//               </p>
//             </div>
//           </div>
//           <Button className="text-right" variant="outline">
//             <Pen />
//           </Button>
//         </div>

//         <div className="my-5">
//           <div className="flex items-center gap-3 my-2">
//             <Mail />
//             <span>satyam@gmail.com</span>
//           </div>
//           <div className="flex items-center gap-3 my-2">
//             <Contact />
//             <span>1234567890</span>
//           </div>
//         </div>

    //     <div >
    //       <h1 className="font-bold underline">Skills :</h1>
    //       <div className="flex items-center gap-2 mt-2">
    //         {skills.length != 0 ? (
    //           skills.map((item, index) => <span
    //   key={item}
    //   className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
    // >
    //   {item}
    // </span>)
    //         ) : (
    //           <span>NA</span>
    //         )}
    //       </div>
    //     </div>
        

//         <div className="grid w-full max-w-sm items-center gap-1.5">
//             <Label className="text-md font-bold">Resume</Label>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Profile;

import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs'

// const skills = ["Html", "Css", "Javascript", "Reactjs"]
const isResume = true;

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const {user} = useSelector(store=>store.auth);

    return (
        <div>
            <Navbar />
            <div className='max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8'>
                <div className='flex justify-between'>
                    <div className='flex items-center gap-4'>
                        <Avatar className="h-24 w-24">
                            {/* <AvatarImage src="https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg" alt="profile" /> */}
                            <AvatarImage
  src={user?.profile?.profilePhoto}
  alt={user?.fullname}
/>
                        </Avatar>
                        <div>
                            <h1 className='font-medium text-xl'>{user?.fullname}</h1>
                            <p>{user?.profile?.bio}</p>
                        </div>
                    </div>
                    <Button onClick={() => setOpen(true)} className="text-right" variant="outline"><Pen /></Button>
                </div>
                <div className='my-5'>
                    <div className='flex items-center gap-3 my-2'>
                        <Mail />
                        <span>{user?.email}</span>
                    </div>
                    <div className='flex items-center gap-3 my-2'>
                        <Contact />
                        <span>{user?.phoneNumber}</span>
                    </div>
                </div>
                <div className='my-5'>
                    <h1>Skills</h1>
                    <div className='flex items-center gap-1'>
                        {
                            user?.profile?.skills.length !== 0 ? user?.profile?.skills.map((item, index) => <span
      key={item}
      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
    >
      {item}
    </span>) : <span>NA</span>
                        }
                    </div>
                </div>
                <div className='grid w-full max-w-sm items-center gap-1.5'>
                    <Label className="text-md font-bold">Resume</Label>
                    {
                        isResume ? <a target='blank' href={user?.profile?.resume} className='text-blue-500 w-full hover:underline cursor-pointer'>{user?.profile?.resumeOriginalName}</a> : <span>NA</span>
                    }
                </div>
            </div>
            <div className='max-w-4xl mx-auto bg-white rounded-2xl'>
                <h1 className='font-bold text-lg my-5'>Applied Jobs</h1>
                {/* Applied Job Table   */}
                <AppliedJobTable />
            </div>
            <UpdateProfileDialog open={open} setOpen={setOpen}/>
        </div>
    )
}

export default Profile