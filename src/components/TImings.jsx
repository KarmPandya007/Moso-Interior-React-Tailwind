const TImings = () => {
    return (
        <div>
            <div
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1721149122657-7b5440f39160?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VidXJiYW4lMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D')",
                    objectFit: "cover",
                    width: "100%",
                    height: "100%"
                }}
                className="flex mt-40 mb-25 px-34 pt-40 pb-30"
            >
                <div className="box flex flex-col justify-center align-center rounded-xl border-t-7 border-orange-400 p-10 bg-white shadow-2xl h-[400px] w-[550px]">
                    <p className="text-gray-800 font-bold text-6xl"> Opening Hours </p>
                    <br />
                    <br />
                    <p className="text-lg text-gray-600 font-bold pl-20">
                        <span className="text-gray-400"> Monday - Friday </span> ~ 8:00 AM - 6:00 PM
                    </p>
                    <br />
                    <p className="text-lg text-gray-600 font-bold pl-20">
                        <span className="text-gray-400"> Saturday </span> ~ 10:00 AM - 10:00 PM
                    </p>
                    <br />
                    <p className="text-lg text-gray-600 font-bold pl-20">
                        <span className="text-gray-400"> Sunday </span> ~ Closed
                    </p>
                </div>
            </div>
        </div>
    );
}

export default TImings