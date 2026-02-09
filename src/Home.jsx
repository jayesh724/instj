import Story from "./Story";

import PostCard from "./components/PostCard";

import Flowshow from "./Flowshow";

function Home() {
    return (
        <main className="flex items-start  " >


            
            <div className="ml-40  w-[46%]">
                <Story />
                
                
                <PostCard />
                
            </div>
            <Flowshow/>
         

        </main>
    )
}
export default Home;
