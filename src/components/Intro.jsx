import React from 'react'

const Intro = () => {
    return (
        <div>
            <div
                id="page1"
                className="flex flex-col items-center justify-center text-center h-[540px] bg-cover bg-center bg-[url('https://www.tooplate.com/templates/2133_moso_interior/images/slideshow/interior-wall-mockup-with-sofa-cabinet-living-room-with-empty-white-wall-background-3d-rendering.jpg')]"
            >
                <p className="text-red-400 text-xl font-bold mb-10 px-10">
                    Welcome to Moso Interior
                </p>
                <h1 className="text-gray-800 font-bold text-6xl">
                    Decorate a beautiful <br /> interior for your space
                </h1>
            </div>
        </div>

    )
}

export default Intro