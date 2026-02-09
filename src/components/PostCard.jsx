import { FaRegComment } from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import { BsThreeDots } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import {Link} from "react-router-dom"


  const pc =[ 
    
    
  {
    id: 1,
    img: "https://cdn-icons-png.flaticon.com/512/1177/1177568.png",
    image: "https://picsum.photos/id/1011/600/600",
    username: "loki_avengers",
    icon: "15k",
    icon2: "9k",
  },
  {
    id: 2,
    img: "https://cdn-icons-png.flaticon.com/512/1177/1177568.png",
    image: "https://picsum.photos/id/1025/600/600",
    username: "binni_singh",
    icon: "12k",
    icon2: "7k",
  },
  {
    id: 3,
    img: "https://cdn-icons-png.flaticon.com/512/1177/1177568.png",
    image: "https://picsum.photos/id/1035/600/600",
    username: "rohan_clicks",
    icon: "20k",
    icon2: "14k",
  },
  {
    id: 4,
    img: "https://cdn-icons-png.flaticon.com/512/1177/1177568.png",
    image: "https://picsum.photos/id/1041/600/600",
    username: "neha_designs",
    icon: "18k",
    icon2: "11k",
  },
  {
    id: 5,
    img: "https://cdn-icons-png.flaticon.com/512/1177/1177568.png",
    image: "https://picsum.photos/id/1057/600/600",
    username: "aman_travels",
    icon: "25k",
    icon2: "19k",
  },
  {   id:6,
        img:"https://cdn-icons-png.flaticon.com/512/1177/1177568.png",
        image:"https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAzL3JtNTk3ZGVzaWduLWMtY2hvbmctMDAxLmpwZw.jpg",
        username:"loki",
        icon:" 19k",
        icon2:" 4k",
    },

  ];

function PostCard(){
    return(
        <main>
        <>
      { pc.map((s)=> <div className=" bg-white w-[70%] mt-10 p-2 h-[500px]">
                    {/* top  */}
                    <div className=" flex justify-between items-center mb-5">
                        {/* left  */}
                       <div className="flex items-center gap-2">
                       <img  src={s.img}  alt="" className=" w-10 h-10" />
                        <div className="">
                            <div className="flex gap-2">
                                <h5 className=" font-bold">{s.username}</h5>
                                <span>8W</span>
                                <Link className="text-blue-500" to=""></Link>
                            </div>
                            <p>Sub title</p>
                        </div>
                       </div>
                       {/* right  */}
                        <BsThreeDots />
                    </div>

                    {/* center  */}
                    <div className="bg-yellow-300 h-[75%]">
                        <img src={s.image} alt="" className="h-[100%] w-[100%]" />
                        <div className="flex justify-between mt-5">
                            <div className="flex gap-2 ">
                                <p className="flex items-center">
                                <FaRegHeart  />{s.icon}
                            </p>
                            <p className="flex items-center">
                                <FaRegComment />{s.icon2}
                            </p>
                            <p className="flex items-center">
                                <FaLocationArrow />{s.icon}
                            </p>
                            </div>

                            <CiSaveDown2 />
                        </div>
                    </div>
               <div > 
                    
                </div>
                
                
                </div> )}
              
        </>

        
                      
        </main>
    )
}


export default PostCard ;