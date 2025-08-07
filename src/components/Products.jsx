import bathroom from '../assets/bathroom.jpg'
import dinning from '../assets/dinning.jpg'
import livingroom from '../assets/livingroom.jpg'
import kitchen from '../assets/kitchen.jpg'
import childrensroom from '../assets/childrensroom.jpg'

const Products = () => {
    return (
        <div><div className="flex flex-col justify-center align-center pl-35">
            <p className="text-green-800 font-bold my-4">Moso Design Shop</p>
            <p className="font-bold text-4xl"><span className="text-orange-800">Interior</span> Products</p>
            <div className="images flex flex-col pt-10">
                <div className="flex flex-row">
                    <div
                        className="bathroom flex flex-col gap-4 hover:scale-105 transition-transform duration-300 cursor-pointer">
                        <img src={bathroom} alt="" className="rounded-lg h-[350px] w-[550px] mr-6" />
                            <p className="text-2xl text-gray-800 font-bold ml-4">Bathroom</p>
                    </div>
                    <div
                        className="dinning flex flex-col gap-4 hover:scale-105 transition-transform duration-300 cursor-pointer">
                        <img src={dinning} alt="" className="rounded-lg h-[350px] w-[550px] mr-6" />
                            <p className="text-2xl text-gray-800 font-bold ml-4">Dinning</p>
                    </div>
                </div>

                <div className="images flex flex-row gap-4">
                    <div
                        className=" livingroom flex flex-col mt-10 gap-4 hover:scale-105 transition-transform duration-300 cursor-pointer">
                        <img src={livingroom} alt="" className="rounded-lg h-[330px] w-[350px] mr-6" />
                            <p className="text-2xl text-gray-800 font-bold ml-4">Living Room</p>
                    </div>
                    <div
                        className="chefkitchen flex flex-col mt-10 gap-4 hover:scale-105 transition-transform duration-300 cursor-pointer">
                        <img src={kitchen} alt="" className="rounded-lg h-[330px] w-[350px] mr-6" />
                            <p className="text-2xl text-gray-800 font-bold ml-4">Chef Kitchen</p>
                    </div>
                    <div
                        className="childrenroom flex flex-col mt-10 gap-4 hover:scale-105 transition-transform duration-300 cursor-pointer">
                        <img src={childrensroom} alt="" className="rounded-lg h-[330px] w-[350px] mr-6" />
                            <p className="text-2xl text-gray-800 font-bold ml-4">Children's Room</p>
                    </div>
                </div>

            </div>


        </div></div>
    )
}

export default Products