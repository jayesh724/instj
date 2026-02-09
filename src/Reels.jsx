import { FaRegComment } from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import { BsThreeDots } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
function Reels() {
      
     const rels =[

       {
    img1:"https://picsum.photos/id/1015/300/300",
    img2:"https://picsum.photos/id/1006/100/100",
    name:"Dev_Stack",
    fl:"Follow",
    sub:"Web Developer",
    icn:"25k",
    icn2:"11k",
    icn3:"14k",
    icn4:"5k",
},
       


{

    
    img1:"https://picsum.photos/id/1011/300/300",
    img2:"https://picsum.photos/id/1005/100/100",
    name:"Aarav_K",
    fl:"Follow",
    sub:"Photographer",
    icn:"12k",
    icn2:"4k",
    icn3:"6k",
    icn4:"1k",
},
{
    img1:"https://picsum.photos/id/1012/300/300",
    img2:"https://picsum.photos/id/1001/100/100",
    name:"Simran_UI",
    fl:"Follow",
    sub:"UI Designer",
    icn:"18k",
    icn2:"7k",
    icn3:"9k",
    icn4:"3k",
},


  {
    img1:"https://picsum.photos/id/1027/300/300",
    img2:"https://picsum.photos/id/1012/100/100",
    name:"Kriti_Art",
    fl:"Follow",
    sub:"Digital Artist",
    icn:"14k",
    icn2:"6k",
    icn3:"9k",
    icn4:"2k",
},
{
    img1:"https://picsum.photos/id/1035/300/300",
    img2:"https://picsum.photos/id/1025/100/100",
    name:"Rahul_Fit",
    fl:"Follow",
    sub:"Fitness Coach",
    icn:"20k",
    icn2:"8k",
    icn3:"11k",
    icn4:"4k",
},

 {
            img1:"https://i.pinimg.com/736x/31/31/66/313166b4885358f9433e559e0a00f610.jpg",
            img2:"https://img.freepik.com/premium-vector/default-female-user-profile-icon-vector-illustration_276184-169.jpg" ,
            name:"Aranya-2pareek",
            fl:"Follow",
            sub:"Subtitle",
            icn:"10k",
            icn2:"2k",
            icn3:"3k",
             icn4:"2k",
            
        },

     ];


    return (
        <main>
          { rels.map((a)=><div className=" relative  mt-10 ml-130 w-[400px] h-[600px] ">
                <img src={a.img1} alt="" className=" rounded-2xl h-[100%] w-[100%]" />
                <div className=" absolute bottom-0 text-white">
                     <div className="flex items-end  pt-10 pl-10  gap-2">
                <img src={a.img2}  alt="" className=" rounded-full  mb-10 w-10 h-10" />
                
                <div className=" pb-10">
                    <div className="flex  gap-2">
                        <h5 className=" font-bold">{a.name}</h5>
                        <span>8W</span>
                        <Link className="bg-blue-500 rounded-1xl" to="">{a.fl}</Link>
                    </div>
                    <p>{a.subtitle}</p>
                </div>
            </div>
                </div>
                <div className=" h-[300px] w-[100px] absolute -right-28 top-72">
                         <div className="  flex flex-col gap-2 ">
                            <FaRegHeart  className=" w-5 h-5"/> {a.icn}
                             <FaRegComment  className="  w-5 h-5"/> {a.icn2}
                              <FaLocationArrow className=" w-5 h-5" /> {a.icn3}
                               <CiSaveDown2 className=" w-5 h-5"/> {a.icn4}
                                <BsThreeDots className=" w-5 h-5" />
                                <img src={a.img2}  alt="" className=" rounded-full  mb-10 w-10 h-10" />

                                
                         </div>
                </div>
            </div> )}  

        </main>
    )
}
export default Reels;