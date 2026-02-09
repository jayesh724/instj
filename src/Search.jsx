import { ImCross } from "react-icons/im";

function Search() {
    return (
        <div className=" w-380 h-500  ">

            <div className=" flex flex-col  ml-20 h-300 w-130 position fixed  ">
               
                <ImCross className="ml-110 mt-4  w-5 h-5" />
                  <span className="ml-5 p-2 text-2xl">Search </span>
                 <div className="p-2"> <from> <input  className=" w-120 p-3 rounded-4xl border-2 border-amber-900" placeholder="  search" type="text"></input></from></div>
                  <div className=" h-100"><span className="ml-5 text-2xl">message </span> <h1 className="mt-70 ml-50 text-2xl ">request </h1></div>
            
            </div>





        </div>
    )
}

export default Search;