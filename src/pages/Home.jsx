function Home() {
  return (
    <div className="flex flex-col bg-white w-80 mx-auto ">

      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-200">
        <h3 className="text-base font-semibold text-gray-900">Account Settings</h3>
      </div>
      <div className="bg-gray-200 h-150 rounded">

      
      {/* Profile Section */}
      <div className="flex items-center gap-4 px-4 py-5  ">

        {/* Avatar with camera icon */}
        <div className="relative w-16 h-16 shrink-0">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="absolute bottom-0 left-8 bg-violet-600 rounded-full p-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7zm7-10h-1.17l-1.24-1.35A1 1 0 0 0 15.86 4H8.14a1 1 0 0 0-.73.32L6.17 5.5H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z"/>
            </svg>
          </div>
        </div>

        {/* Name & Email */}
        <div>
          <p className="text-sm font-bold text-gray-900">Marry Doe</p>
          <p className="text-xs text-gray-500">Marry@Gmail.Com</p>
        </div>
      </div>

      {/* Bio */}
      <div className="px-4 py-5 border-b border-dashed border-gray-400 ">
        <p className="text-sm text-gray-700 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
      <div className="px-4 py-5 border-b border-dashed border-gray-400 mt-70 "></div>
</div>
    </div>
  );
}

export default Home;