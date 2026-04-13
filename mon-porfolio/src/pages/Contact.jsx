function Contact() {
    return (
        <section className="text-center">
            <h2>Contact</h2>
            <div className="flex flex-col gap-4 w-full max-w-sm mx-auto">
                <input type="text" 
                    className="border border-gray-200 rounded-xl px-4 py-4" 
                    placeholder="Nom : "
                />
                <input type="email" 
                    className="border border-gray-200 rounded-xl px-4 py-4" 
                    placeholder="Email : "
                />
                <textarea name="message"
                    id="message"
                    className="border border-gray-200 rounded-xl px-4 py-4" 
                >
                    Message :
                </textarea>
                <button className="bg-pink-400 text-white px-3 py-1 rounded-lg hover:bg-pink-600 transition-colors text-sm font-medium">
                    Envoyer
                </button>

            </div>
        </section>
    )
}

export default Contact