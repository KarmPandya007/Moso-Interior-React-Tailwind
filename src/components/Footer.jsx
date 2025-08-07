import React from 'react'

const Footer = () => {
    return (
        <div>
            <div class="bg-gray-900 text-gray-200 py-8 mt-16">
                <div class="container mx-auto flex flex-col md:flex-row items-center justify-between px-8">
                    <div class="flex items-center mb-4 md:mb-0">
                        <span class="text-yellow-400 text-2xl font-bold">Moso <span class="text-red-800">Inter</span><span
                            class="text-green-600">ior</span></span>
                    </div>
                    <ul class="flex space-x-6 mb-4 md:mb-0">
                        <li><a href="#page1" class="hover:text-yellow-400 transition">Home</a></li>
                        <li><a href="#page2" class="hover:text-yellow-400 transition">About</a></li>
                        <li><a href="#page3" class="hover:text-yellow-400 transition">Shop</a></li>
                        <li><a href="#" class="hover:text-yellow-400 transition">Reviews</a></li>
                        <li><a href="#" class="hover:text-yellow-400 transition">Contact</a></li>
                    </ul>
                    <div class="text-sm text-gray-400">
                        &copy; 2024 Moso Interior. All rights reserved.
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer