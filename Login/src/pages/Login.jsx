
import toast from 'react-hot-toast'
import React from 'react'
import { useForm } from "react-hook-form"
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaUser, FaLock } from 'react-icons/fa'

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      password: data.password
    }

    await axios.post('http://localhost:4001/user/login', userInfo)
    .then((res) => {
      console.log(res.data)
      toast.success('Login successful! Welcome back.', {
        style: {
          border: '1px solid #713200',
          padding: '16px',
          color: '#713200',
        },
        iconTheme: {
          primary: '#713200',
          secondary: '#FFFAEE',
        },
      });
      // Redirect to home or dashboard ? For now just alert success
    })
    .catch((error) => {
      console.log(error)
      if (error.response) {
        if (error.response.status === 404) {
            toast.error('User not found. Redirecting to Register...', {
                duration: 4000,
                position: 'top-center',
            });
            setTimeout(() => {
                navigate('/register')
            }, 2000)
        } else {
            toast.error(error.response.data.message || "Login failed")
        }
      }
    })
  }

  return (
    <div className='flex items-center justify-center min-h-screen relative overflow-hidden'>
       {/* Background Elements */}
       <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
       <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
       <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className='relative z-10 w-full max-w-md p-8 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl text-white'
      >
        <h1 className='text-4xl font-extrabold text-center mb-6 tracking-wide drop-shadow-lg'>Welcome Back</h1>
        <p className="text-center mb-8 text-gray-200 font-light">Login to access your account</p>
        
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
          <div className='relative'>
            <FaUser className="absolute top-3 left-3 text-gray-300" />
            <input 
                type='text' 
                {...register("fullname", { required: true })} 
                className='w-full pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent placeholder-gray-300 text-white transition-all' 
                placeholder='Fullname' 
                id='fullname'
            />
            {errors.fullname && <span className='text-red-300 text-sm mt-1 block'>Fullname is required</span>}
          </div>

          <div className='relative'>
            <FaLock className="absolute top-3 left-3 text-gray-300" />
            <input 
                type='password' 
                {...register("password", { required: true })} 
                className='w-full pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent placeholder-gray-300 text-white transition-all' 
                placeholder='Password' 
                id='password'
            />
            {errors.password && <span className='text-red-300 text-sm mt-1 block'>Password is required</span>}
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit" 
            className='w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-bold shadow-lg text-white hover:from-purple-600 hover:to-pink-700 transition-all cursor-pointer'
          >
            Login
          </motion.button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-200">
            Don't have an account? <Link to="/register" className="font-bold underline hover:text-white">Register here</Link>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
