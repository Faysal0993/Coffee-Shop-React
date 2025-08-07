// Footer.jsx (Responsive Footer)
function Footer() {
  return (
    <footer className="bg-slate-700 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-2">About Us</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, sit.</p>
          <div className="flex gap-3 mt-4">
            <i className="fa-brands fa-facebook-messenger"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-youtube"></i>
            <i className="fa-brands fa-whatsapp"></i>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-2">Information</h2>
          <ul className="space-y-1">
            <li>About</li>
            <li>Daily Delivery</li>
            <li>Privacy Policy</li>
            <li>Sales</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-2">Account</h2>
          <ul className="space-y-1">
            <li>My Account</li>
            <li>Orders</li>
            <li>Returns</li>
            <li>Shipping</li>
            <li>Wishlist</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-2">Store</h2>
          <ul className="space-y-1">
            <li>Affiliate</li>
            <li>Discount</li>
            <li>Sales</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-2">Contact Us</h2>
          <p>Mogadishu, Somalia</p>
          <p>Phone: 0612830993</p>
          <input type="text" placeholder="Enter your email" className="w-full mt-2 px-3 py-2 text-black rounded" />
          <button className="mt-2 bg-red-600 w-full py-2 rounded text-white">Subscribe</button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
