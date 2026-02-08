import Img1 from '../assets/image1.webp'

export default function Hero() {
  return (
    <>
      <div className="w-full h-screen flex items-start">
        <div className="relative w-1/2 h-full flex flex-col">
          <img
            src={Img1}
            className="w-full h-full object-cover"
            alt="Hero"
          />
        </div>


        <div className='w-1/2 h-full flex flex-col p-20 justify-between items-center'>
          <div className='w-full flex flex-col max-w-[550px]:'>
            <div className='w-full flex flex-col mb-2'>
              <h3 className='text-3xl font-semibold mb-2 text-emerald-800'>Login</h3>
              <p className='text-sm text-emerald-950 mb-2'>Welcome back Please Enter your details</p>
            </div>
            <div className=' w-full flex flex-col '>
              <input
                type='email'
                placeholder='EMAIL'
                className='with-full text-black py-2 my-2 bg-transparent border-b border-black outline-none focus:outline-none' />

              <input
                type='password'
                placeholder='PASSWORD'
                className='with-full text-black py-2 my-2 bg-transparent border-b border-black outline-none focus:outline-none' />
            </div>

            <div className='w-full flex items-center justify-center'>
              <div className='w-full flex items-center'>
                <input type='checkBox' className='w-4 h-4 mr-2' />
                <p className='text-sm'>Remember Me for 30 days</p>
              </div>
              <p className='text-sm font-medium whitespace-nowrap cursor-pointer underline underline-offset-2'>Forgot Password</p>
            </div>
            <div className='w-full flex flex-col my-4'>
              <button className='w-full text-white my-2  font-semibold bg-emerald-600 rounded-md p-4 text-center flex items-center justify-center'>
                Log In
              </button>

              <button className='w-full text-emerald-600 my-2 font-semibold bg-white border-1 rounded-md p-4 text-center flex items-center justify-center'>
                Register
              </button>
            </div>

            <div className='w-full flex items-center justify-center relative py-2'>
              <div className='w-full  h-[1px]: bg-black'></div>
              <p className='text-lg absolute text-black/80 bg-white'>OR</p>
            </div>
          </div>

          <div className='w-full text-emerald-600 my-2 font-semibold bg-white border-1 rounded-md p-4 text-center flex items-center justify-center'>
                Sign In With Google
               </div>

          <div className='w-full flex items-center justify-center'>
            <p className='text-sm font-normal text-black'>Don't have an account! <span className='font semibold underline underline-offset-2 cursor-pointer'>sign up for free</span></p>
          </div>
        </div>
      </div>
    </>
  )
}
