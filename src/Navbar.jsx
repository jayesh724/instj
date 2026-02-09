 import {Link} from "react-router-dom"
 import { IoHomeSharp } from "react-icons/io5";
 import { IoPlayOutline } from "react-icons/io5";
 import { FaPaperPlane } from "react-icons/fa";
 import { IoSearch } from "react-icons/io5";
import { FaRegCompass } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { CgDetailsMore } from "react-icons/cg";
import { CgProfile } from "react-icons/cg";
import { BsThreeDots } from "react-icons/bs";
 function Navbar(){
     
     
   
   return(
    

    
    <nav className="  w-[80px] h-[120px] fixed ">
       <div className="flex flex-col gap-10 pt-10   w-3.9 h-2.9">
        
        <Link to="/Home"><IoHomeSharp className="ml-5 w-5 h-5" /> </Link>
         <Link to="/Reels"><IoPlayOutline className="ml-5 w-5 h-5" /></Link>
          <Link to="/message"> <FaPaperPlane className="ml-5 w-5 h-5"/></Link>
          <Link to="/search"><IoSearch className="ml-5 w-5 h-5"/></Link>
          <Link to="/explore "><FaRegCompass className="ml-5 w-5 h-5" /></Link>
           <Link to="">< FaRegHeart className="ml-5 w-5 h-5" /></Link> 
           <Link to="" ><FaPlus className="ml-5 w-5 h-5" /></Link> 
         <Link> <CgDetailsMore className="ml-5 w-5 h-5"/></Link>
         <Link to="/profile"><CgProfile className="ml-5 w-5 h-5" /></Link>
       <Link> <BsThreeDots className="ml-5 w-5 h-5"/></Link> 
        </div>


        
     </nav>
        
    

)
 }
 export default Navbar;