import React, { useState } from 'react';
import { X } from 'lucide-react';

const Navbar = () => {
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [profileImage, setProfileImage] = useState(localStorage.getItem('profileImage') || '');
  const [tempUsername, setTempUsername] = useState(username);

  const handleSaveAccount = () => {
    localStorage.setItem('username', tempUsername);
    setUsername(tempUsername);
    setShowAccountModal(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        localStorage.setItem('profileImage', reader.result);
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <nav className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-film text-purple-500 text-3xl"></i>
              <span className="text-white text-xl font-bold hidden sm:block">Popcorn</span>
            </div>

            <div className="flex items-center gap-4">
              <button onClick={() => setShowAccountModal(true)} className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-800 transition-colors" aria-label="Account">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-8 h-8 rounded-full object-cover border-2 border-purple-500"/>
                ) : (
                  <i className="fas fa-user-circle text-gray-300 text-2xl"></i>
                )}
                {username && (
                  <span className="text-white text-sm hidden md:block">{username}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {showAccountModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl p-6 max-w-md w-full border border-gray-800 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Account Settings</h2>
              <button onClick={() => setShowAccountModal(false)} className="p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white"><X size={24} /></button>
            </div>

            <div className="flex flex-col items-center mb-6">
              <div className="relative mb-4">{profileImage ? (<img src={profileImage} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-purple-500"/>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-800 flex items-center justify-center border-4 border-gray-700">
                    <i className="fas fa-user text-gray-600 text-5xl"></i>
                  </div>
                )}
                <label htmlFor="imageUpload" className="absolute bottom-0 right-0 bg-purple-600 p-2 rounded-full cursor-pointer hover:bg-purple-700 transition-colors shadow-lg">
                  <i className="fas fa-camera text-white"></i>
                </label>
                <input id="imageUpload" type="file" accept="image/*" onChange={handleImageUpload}className="hidden"/>
              </div>
              <p className="text-gray-400 text-sm">Click to upload photo</p>
            </div>

            <div className="mb-6">
              <label className="block text-gray-300 mb-2 font-medium">Username</label>
              <input type="text" placeholder="Enter your username" value={tempUsername} onChange={(e) => setTempUsername(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"/>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowAccountModal(false)} className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition-colors font-medium">Cancel</button>
              <button onClick={handleSaveAccount} className="flex-1 px-4 py-3 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors font-medium shadow-lg">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;