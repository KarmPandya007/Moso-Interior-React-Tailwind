import React from 'react';
import circlephoto1 from '../assets/circlephoto1.jpg'
import circlephoto2 from '../assets/circlephoto2.jpg'

const OurStory = () => {
    return (
        <div>
            <div id="page2" className="flex flex-row">
                <div className="flex flex-col pt-40 pl-35">
                    <p className="text-green-800 font-bold"> Our Story </p>
                    <h1 className="text-4xl font-bold my-4">
                        <span className="text-gray-600"> Introducing </span> Moso
                    </h1>
                    <p className="text-gray-600 text-2xl font-bold">
                        Since 1986, We crafted interior <br /> products for better spaces
                    </p>
                    <p className="text-gray-600 my-6 tracking-wider text-lg">
                        Moso Interior is a free Bootstrap 5 HTML CSS template
                        <br /> for your website. Tooplate is one of the best
                        websites <br /> to download 100% free HTML Templates for web designers <br /> and developers around the
                        world. Thank you
                        for visiting. <br />
                    </p>
                </div>
                <div className="images flex pt-40">
                    <img
                        src={circlephoto1}
                        alt=""
                        className="rounded-full h-[250px] w-[250px] mr-4"
                    />
                </div>
                <div className="images flex pt-40">
                    <img
                        src={circlephoto2}
                        alt=""
                        className="rounded-full h-[360px] w-[360px] mr-6"
                    />
                </div>
            </div>
        </div>
    );
};

export default OurStory;