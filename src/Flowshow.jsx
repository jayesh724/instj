import { Link } from "react-router-dom"
function Flowshow() {
        const flw = [
            {
                 id:1,
                img1:"https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png",
                name:"username",
                nw:"switch",
                sub:"Follow by arun",
                wek:"8w",
            },

        ]

         const flw2 = [
            {
                 id:1,
                img1:"https://cdn-icons-png.flaticon.com/512/1177/1177568.png",
                name:"ravi meena",
                nw:"Follow",
                wekn:"6w",
                sub:"Follow by mukesh",
            },
              {
                 id:1,
                img1:"https://img.freepik.com/premium-vector/account-icon-user-icon-vector-graphics_292645-552.jpg?semt=ais_hybrid&w=740&q=80" ,
                name:"jayesh new ",
                nw:"Follow",
                  wekn:"6w",
                sub:"Follow by rahul",
            },
            {
                 id:1,
                img1:"https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80" ,
                name:"vikki kulkarni",
                nw:"Follow",
                  wekn:"6w",
                sub:"Follow by rahul",
            },
            {
                 id:1,
                img1:"https://img.freepik.com/premium-vector/default-female-user-profile-icon-vector-illustration_276184-169.jpg" ,
                name:"pinku singh",
                nw:"Follow",
                  wekn:"6w",
                sub:"Follow by raman",
            },

        ];

    return (
        <div>
            {/* left side */}
         { flw.map ((a) =>  <div className="flex items-end  pt-10 pl-10 ml-20 gap-2">
               <img src={a.img1} alt="" className=" w-10 h-10" />
                <div className="">
                    <div className="flex gap-2">
                        <h5 className=" font-bold"> {a.name}</h5>
                        <span>{a.wek}</span>
                        <Link className="text-blue-500" to="">{a.nw}</Link>
                    </div>
                    <p>{a.sub}</p>
                </div>
            </div>
             )
            }

        
           <div className="flex items-end  pt-10 pl-10 ml-20  gap-2"><h1>Suggest for you </h1><span className="ml-20">See All </span></div>
           { flw2.map( (a) =>   <div className="flex items-end  pt-10 pl-10   ml-20 gap-2">
                <img src={a.img1} alt="" className=" w-10 h-10" />
                <div className="">
                    <div className="flex gap-2">
                        <h5 className=" font-bold">{a.name}</h5>
                        <span>{a.wekn}</span>
                        <Link className="text-blue-500" to="">{a.nw}</Link>
                    </div>
                    <p>{a.sub}</p>
                </div>
            </div> )}
            
            

            
           

          <div className="flex  flex-col direction-column items-end    pt-10 pl-10  gap-5"> 
               <p><span> About</span>
                <span>Help</span>
                <span>Press</span>
                </p> 
               
                <p className="[word-spacing:10px]" >
                <span>API</span>
                <span>Jobs</span>
                <span>Privacy</span>
                <span>Terms</span>
                <span>Locations</span></p>
                   
                    <div >
              <h1>© 2026 Instagram from Meta</h1> </div>
               </div> 

           


        </div>
        )
}

export default Flowshow;