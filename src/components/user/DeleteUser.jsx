import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { AuthContextAPI } from '../../Context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { deleteUser } from 'firebase/auth'
import { deleteDoc, doc } from 'firebase/firestore'
import { __DB } from '../../backend/FirebaseConfig'

const DeleteUser = () => {
    let [text,setText]=useState("")
    let {authUser}=useContext(AuthContextAPI)
    let navigate=useNavigate()
    let handleChange=(e)=>{
        setText(e.target.value)
    }

    let handleSubmit=async (e)=>{
        e.preventDefault()
        try {
            if(text.toLowerCase().trim()=="delete account"){
                let user_collection=doc(__DB,"Updateprofile",authUser?.uid)
               await deleteUser(authUser)
               await deleteDoc(user_collection)
                toast.success("Account deleted")
                navigate("/auth/Register")
            }
        } catch (error) {
            toast.error(error.message)
            
        }
    }
  return (
    <section className="text-white h-[100%] w-[100%]   flex items-center justify-center">
        <article className="min-h-[400px] w-[50%] bg-slate-900 rounded-xl p-4">
            <h2 className="text-white text-center text-2xl">Delete Account</h2>
            <form className='mt-6 flex flex-col gap-4' onSubmit={handleSubmit}>
                <div>
                    <h3>Are you sure u want to delete a account?</h3>
                    <h3>If yes delete a account !</h3>
                </div>
                <input type="text" placeholder='Delete Account' className="outline-none bg-white py-2 px-4 rounded-lg text-black w-[100%]" name='text' value={text} onChange={handleChange} />
                <button className="w-[100%] flex justify-center py-3 px-2 bg-red-600 rounded-lg mt-2 cursor-pointer hover:bg-red-500" >Delete Account</button>
            </form>
        </article>
    </section>
  )
}

export default DeleteUser