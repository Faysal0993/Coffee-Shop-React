// Contact.jsx (Responsive Contact Page)
function Contact() {
  return (
    <div className="px-4 py-10 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">Contact Us</h1>
        <form className="space-y-6">
          <div>
            <label className="block mb-1 text-gray-700">Name</label>
            <input type="text" placeholder="Your name" className="w-full border px-4 py-2 rounded" />
          </div>
          <div>
            <label className="block mb-1 text-gray-700">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full border px-4 py-2 rounded" />
          </div>
          <div>
            <label className="block mb-1 text-gray-700">Message</label>
            <textarea rows="4" placeholder="Write your message..." className="w-full border px-4 py-2 rounded"></textarea>
          </div>
          <button className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700 transition">Send Message</button>
        </form>
        <div className="mt-10 text-gray-600 text-center">
          <p><strong>Email:</strong> support@feysalF4k.com</p>
          <p><strong>Phone:</strong> +252 612 83 09 93</p>
          <p><strong>Address:</strong> Mogadishu, Somalia</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;