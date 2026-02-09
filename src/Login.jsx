 import { FaInstagram } from "react-icons/fa";

 function Login(){
   
   return(<div>
 
    
   <div className="  flex  ">
          <div className="  bg-black h-[750px] w-[50%]">
            <img  className="w-[120px] h-[90px]"src="https://www.transparentpng.com/thumb/logo-instagram/P7ygLs-logo-instagram-icon.png" alt="" />
        <img className="  mt-15  ml-40 w-100 h-[350px]" src=" https://static.cdninstagram.com/rsrc.php/v4/yt/r/pAv7hjq-51n.png"></img>
      </div>
      <div className="flex w-[40%] mt-10 min-h-full flex-col px-6 py-12 ">
        
        <div className="sm:mx-auto sm:w-full sm:max-w-sm flex flex-col items-center">
          <FaInstagram className=" text-pink-600  text-5xl text-center" />
          <h2 className=" text-center text-2xl/9 font-bold tracking-tight text-black">Sign in to your account</h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-black-400">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="block w-full rounded-md border-2 border-blue-600 bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-black-400">
                  Password
                </label>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-md border-2 border-blue-600 bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Sign in
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not sign up ?{' '}
            <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
               then create account 
            </a>
          </p>
        </div>
      </div>

   
   </div>
   



    </div>)
}
export default Login;