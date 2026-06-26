const Nav = () => {
  return (
    <nav className="max-w-7xl mx-auto flex justify-between items-center py-5 px-6">
      <div>
        <img src="/Img/LOGO1.png" alt="logo" className="h-14" />
      </div>

      <ul className="flex gap-8 font-medium text-gray-700">
        <li className="cursor-pointer hover:text-black">Home</li>
        <li className="cursor-pointer hover:text-black">About</li>
        <li className="cursor-pointer hover:text-black">Product</li>
        <li className="cursor-pointer hover:text-black">Contact</li>
      </ul>
    </nav>
  );
};

export default Nav;
