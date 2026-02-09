 function Story(){

    const str = [
        {
            id: 1,
           
          image:"https://images.stockcake.com/public/4/0/d/40d54653-2b01-4b15-865e-c492c20aee39_large/sunset-photography-session-stockcake.jpg",
        username: "jayesh",
        },
        
  {
    id: 3,
    image: "https://picsum.photos/id/1043/200/200",
    username: "Ayesha",
  },
  {
    id: 4,
    image: "https://picsum.photos/id/1050/200/200",
    username: "Rohit",
  },
  {
    id: 5,
    image: "https://picsum.photos/id/1062/200/200",
    username: "Priya",
  },
  {
    id: 6,
    image: "https://picsum.photos/id/1074/200/200",
    username: "Aman",
  },



    ];
     
    return(
        <main  className="flex ">
            <section  className=" flex flex-row">
        <div className=' flex gap-5'>
            {
                str.map((s) => <div key={s.id}className='text-center'>
                    <div className='w-[100%] h-[80px]  mt-5 rounded-full overflow-hidden border-white border-3 '>
                        <img src={s.image} alt="" className=' rounded-full w-[100%] h-[100%]' />
                    </div>
                    <p className=' mt-2'>{s.username}</p>
                </div>
                )
            }
        </div>
             {/* <div><img  className="  mt-10 ml-20 border-2 border-orange-400 rounded-full w-[70px] h-[70px] bg-blue-600 " src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"></img></div>
              <div ><img  className="  mt-10 ml-20 border-2 border-pink-500 rounded-full w-[70px] h-[70px] bg-blue-600 " src="https://media.istockphoto.com/id/181130787/photo/bicycles-on-bike-roof-carrier.jpg?s=612x612&w=0&k=20&c=qgtT4bZJKLIECm00ZoQlAcPkOAHdnjbVmBxi35N34gU="></img></div>
               <div ><img   className="  mt-10 ml-20 border-2 border-yellow-200 rounded-full w-[70px] h-[70px] bg-blue-600 "src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu51XqkERN4KCU2HF526phPswwmMY9qjexFA&s"></img></div>
                 <div  ><img  className="  mt-10 ml-20 border-2 border-purple-700 rounded-full w-[70px] h-[70px] bg-blue-600 "src="https://static.vecteezy.com/system/resources/thumbnails/056/682/071/small/young-man-posing-for-a-profile-portrait-png.png"></img></div> */}
       </section>
        </main>
    )
 }
 export default Story ;