const ContactUs = () => {
    return (
        <div>
            <div className="flex flex-col items-center justify-center py-16 bg-gray-50 mt-20">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h2>
                <p className="text-lg text-gray-600 mb-8">We'd love to hear from you! Fill out the form below.</p>
                <form className="bg-white shadow-lg rounded-lg px-10 py-8 w-full max-w-lg flex flex-col gap-6">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="name">Name</label>
                        <input
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            type="text" id="name" name="name" required />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="email">Email</label>
                        <input
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            type="email" id="email" name="email" required />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="message">Message</label>
                        <textarea
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            id="message" name="message" rows="4" required></textarea>
                    </div>
                    <button type="submit"
                        className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-6 rounded transition">Send
                        Message</button>
                </form>
            </div>
        </div>
    )
}

export default ContactUs