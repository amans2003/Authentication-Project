import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const Home = () => {
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            const res = await axios.get('http://localhost:3000/logout', {
                withCredentials: true
            })
            if (res.status === 200) {
                toast.success('Logged out successfully')
                navigate('/login')
            }
        } catch (err) {
            toast.error('Logout failed')
        }
    }

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white p-4">
            <div className="text-center">
                <h1 className="text-6xl font-black bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent mb-4">
                     Welcome to Dashboard
                </h1>
                <p className="text-slate-400 text-xl mb-8">You have successfully logged in.</p>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 px-8 py-3 rounded-lg font-bold transition-all shadow-lg active:scale-95 cursor-pointer"
                >
                    Logout
                </button>
            </div>
        </div>
    )
}

export default Home