//import { Button } from "@chakra-ui/react";
 //import New from "./components/New" ;
 import {Routes,Route} from "react-router-dom"
  
  import Home from "./Home";
  import Reels from "./Reels";
  import Layout from "./Layout";
  import Login from "./Login";
  import Message from "./Message";
  import Search from "./Search";
  import Explore from "./Explore";
  //import Createpost from "./Createpost";
  // import Likepages from "./Likepages";
  import Profile from "./Profile";
function App(){
  return (
    <div>
    
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route path="/home" element={<Home/>}/>
      <Route path="/reels" element={<Reels/>}/>
       <Route path="/message" element={<Message/>}/>
       <Route path="/search" element={<Search/>}/>
       <Route path="/explore" element={<Explore/>}/>
       {/* <Route path="/createpost" element={<Createpost/>}/> */}
        {/* <Route path="/likepages" element={<Likepages/>}/> */}
         <Route path="/profile" element={<Profile/>}/>
        </Route>
      <Route path="/login" element={<Login/>}/>
      </Routes>
     

      
    </div>
  )
}

export default App;