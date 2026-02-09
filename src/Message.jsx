import Story from "./Story";
import { FaEdit } from "react-icons/fa";
import { CiLocationArrow1 } from "react-icons/ci";
import { Link } from "react-router-dom";

function Message() {


  const flw2 = [
    {
      id: 1,
      img1: "https://cdn-icons-png.flaticon.com/512/1177/1177568.png",
      name: "ravi meena",
      nw: "Follow",
      wekn: "6w",
      sub: "You send attachment",
    },
    {
      id: 1,
      img1: "https://img.freepik.com/premium-vector/account-icon-user-icon-vector-graphics_292645-552.jpg?semt=ais_hybrid&w=740&q=80",
      name: "jayesh new ",
      nw: "Follow",
      wekn: "6w",
      sub: "You send attachment",
    },
    {
      id: 1,
      img1: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80",
      name: "vikki kulkarni",
      nw: "Follow",
      wekn: "6w",
      sub: "You send attachment",
    },
    {
      id: 1,
      img1: "https://img.freepik.com/premium-vector/default-female-user-profile-icon-vector-illustration_276184-169.jpg",
      name: "pinku singh",
      nw: "Follow",
      wekn: "6w",
      sub: "Pinku send attachment",
    },
    {
      id: 1,
      img1: "https://img.freepik.com/premium-vector/default-female-user-profile-icon-vector-illustration_276184-169.jpg",
      name: "pinku singh",
      nw: "Follow",
      wekn: "6w",
      sub: "Pinku send attachment",
    },
    {
      id: 1,
      img1: "https://img.freepik.com/premium-vector/default-female-user-profile-icon-vector-illustration_276184-169.jpg",
      name: "pinku singh",
      nw: "Follow",
      wekn: "6w",
      sub: "Pinku send attachment",
    },

  ];

  return (

    <div className=" w-380 h-500   ">

      <div className="   flex flex-col  ml-20 h-300 w-130 position fixed ">
        <div className=" p-2 w-120 h-15" >    <FaEdit className="  ml-100 mt-2 w-5 h-5" /> <span className="ml-5 p-2 text-2xl">rakesh_90 </span> </div>
        <div className="p-2"> <from> <input className=" w-120 p-3 rounded-4xl border-2 border-amber-900" placeholder="  search" type="text"></input></from></div>
        <div className="p-2"><Story /></div>
        <div><span className="ml-5 text-2xl">message </span> <span className="ml-70 text-2xl ">request </span></div>
        <div className="bg-red-200 overflow-auto h-[600px]">

          {flw2.map((a) => <div className="  flex  pt-10 pl-2   ml-10 gap-2">
            <img src={a.img1} alt="" className=" w-10 h-10" />
            <div className="">
              <div className="flex gap-2">
                <h5 className=" font-bold">{a.name}</h5>
                <span>{a.wekn}</span>
                <Link className="text-blue-500  ml-10 text-4xl" to="">.</Link>
              </div>
              <p>{a.sub}</p>
            </div>
          </div>)}
        </div>
      </div>




      <div className=" ml-150 h-150 w-150 flex align items-center">
        <div className="h-100 w-150  ml-70  p-5 flex flex-col gap-1 items-center ">
          <CiLocationArrow1 className="w-30 h-30  " /> <h1 > Your messages</h1>
          <p>Send a message to start a chat</p>
          <button className=" p-2 bg-blue-500 rounded-2xl text-white "> Send Messages</button>

        </div></div>


    </div>
  )

}
export default Message;