import React from 'react'

const Navbar = () => {
  return (
    <div>
        <div className="flex justify-center align-center text-2xl font-bold p-4 py-6 px-20 bg-white-700 shadow-md">
        <div className="text-yellow-400">Moso <span className="text-red-800">Inter</span><span className="text-green-600">ior</span>
        </div>
        <ul className="flex ml-auto space-x-4">
            <li className="text-gray-800 text-lg mx-4 hover:text-yellow-600 cursor-pointer transition"> <a href="#page1">
                    Home
                </a></li>
            <li className="text-gray-800 text-lg mx-4 hover:text-yellow-600 cursor-pointer transition"> <a href="#page2">
                    About
                </a></li>
            <li className="text-gray-800 text-lg mx-4 hover:text-yellow-600 cursor-pointer transition"> <a href="#page3">
                    Shop
                </a></li>
            <li className="text-gray-800 text-lg mx-4 hover:text-yellow-600 cursor-pointer transition"> <a href="">
                    Reviews
                </a></li>
            <li className="text-gray-800 text-lg mx-4 hover:text-yellow-600 cursor-pointer transition"> <a href="">
                    Contact
                </a></li>
        </ul>
    </div>
    </div>
  )
}

export default Navbar