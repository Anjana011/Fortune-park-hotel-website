import React, { useState } from 'react';

// Main App component containing the entire page
const App: React.FC = () => {
  // State for form data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    rooms: 1,
    adults: 1,
    children: 0,
    message: '',
  });

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real application, you would send this data to a server
    console.log('Form submitted:', formData);
    // You could also show a success message here
  };

  return (
    <div className="min-h-screen bg-[hsl(175,45%,95%)] flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg md:p-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-[hsl(175,45%,15%)] mb-6">Contact Us</h1>
        <p className="text-center text-gray-500 mb-8">
          Please fill out the form below for any inquiries or to make a booking.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Details Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
              />
            </div>
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
            />
          </div>

          {/* Booking Details Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="checkIn" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
                Check-in Date
              </label>
              <input
                type="date"
                id="checkIn"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
              />
            </div>
            <div>
              <label htmlFor="checkOut" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
                Check-out Date
              </label>
              <input
                type="date"
                id="checkOut"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
              />
            </div>
          </div>

          {/* Room and Guest Counts */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label htmlFor="rooms" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
                Rooms
              </label>
              <input
                type="number"
                id="rooms"
                name="rooms"
                value={formData.rooms}
                onChange={handleInputChange}
                min="1"
                className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
              />
            </div>
            <div>
              <label htmlFor="adults" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
                Adults
              </label>
              <input
                type="number"
                id="adults"
                name="adults"
                value={formData.adults}
                onChange={handleInputChange}
                min="1"
                className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
              />
            </div>
            <div>
              <label htmlFor="children" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
                Children
              </label>
              <input
                type="number"
                id="children"
                name="children"
                value={formData.children}
                onChange={handleInputChange}
                min="0"
                className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
              />
            </div>
          </div>

          {/* Message Section */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-[hsl(175,45%,25%)] mb-1">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-[hsl(175,45%,75%)] rounded-lg focus:ring-[hsl(175,45%,55%)] focus:border-[hsl(175,45%,55%)] transition-colors duration-200"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[hsl(175,45%,25%)] text-white font-bold py-3 px-4 rounded-lg hover:bg-[hsl(175,45%,15%)] transition-colors duration-300 transform hover:scale-105 shadow-md"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;