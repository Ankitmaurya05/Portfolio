const Footer = () => {
  return (
    <footer className="border-t border-gray-300 py-8 px-4">
      <div className="max-w-7xl mx-auto text-center space-y-4">

        <p className="text-gray-600 flex items-center justify-center gap-2">
          Made with <span className="text-red-500 text-lg">❤️</span> by 
          <span className="text-indigo-600 font-semibold">Ankit Maurya</span>
        </p>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
