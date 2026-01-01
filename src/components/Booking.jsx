import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { makeBooking } from '../redux/actions';

const Booking = () => {
  const data = useSelector((state) => state.data); // ✅ Fix: select state.data
  const dispatch = useDispatch();
  const size = data.length;

  const [bookingData, setBookingData] = useState({});

  const handleChange = (e) => {
    const newBookingData = { ...bookingData };
    newBookingData[e.target.name] = e.target.value;
    setBookingData(newBookingData);
  };

  const handBook = (e) => {
    e.preventDefault();

    if (Object.keys(bookingData).length === 5) {
      dispatch(makeBooking({ ...bookingData, id: size + 1 }));
      setBookingData({}); // ✅ Optional: Clear form after booking
    } else {
      alert('Please fill all the fields');
    }
  };

  console.log(bookingData);

  return (
    <div className="md:mt-40 mt-25 mx-4 relative">
      <div className="bg-white rounded-b-md max-w-6xl w-full mx-auto">
        <form className="flex flex-col md:flex-row">
          {/* from */}
          <div className="py-1.5 px-2.5 flex-1 border-r">
            <p className="text-gray-500 pb-2">Destination From</p>
            <div className="flex flex-row">
              <select
                required
                onChange={(e) => handleChange(e)}
                name="from"
                id="from"
                value={bookingData.from || ''}
                className="outline-none p-2 w-full bg-gray-100 text-gray-600 rounded"
              >
                <option value="">Please select</option>
                <option>New York</option>
                <option>London</option>
                <option>Paris</option>
                <option>Rome</option>
              </select>
            </div>
          </div>

          {/* destination to */}
          <div className="py-1.5 px-2.5 flex-1 border-r">
            <p className="text-gray-500 pb-2">Destination To</p>
            <div className="flex flex-row">
              <select
                name="to"
                id="to"
                onChange={(e) => handleChange(e)}
                value={bookingData.to || ''}
                className="outline-none p-2 w-full bg-gray-100 text-gray-600 rounded"
              >
                <option value="">Please select</option>
                <option>New York</option>
                <option>London</option>
                <option>Paris</option>
                <option>Rome</option>
              </select>
            </div>
          </div>

          {/* date */}
          <div className="py-1.5 px-2.5 flex-1 border-r">
            <p className="text-gray-500 pb-2">Journey Date</p>
            <div className="flex flex-row">
              <input
                type="date"
                name="date"
                required
                value={bookingData.date || ''}
                className="outline-none p-2 w-full bg-gray-100 text-gray-600 rounded"
                onChange={(e) => handleChange(e)}
              />
            </div>
          </div>

          {/* guest option */}
          <div className="py-1.5 px-2.5 flex-1 border-r">
            <p className="text-gray-500 pb-2">Guests</p>
            <div className="flex flex-row">
              <select
                name="guests"
                id="guests"
                onChange={(e) => handleChange(e)}
                value={bookingData.guests || ''}
                className="outline-none p-2 w-full bg-gray-100 text-gray-600 rounded"
              >
                <option value="">Please select</option>
                <option>1 Person</option>
                <option>2 Persons</option>
                <option>3 Persons</option>
                <option>4 Persons</option>
              </select>
            </div>
          </div>

          {/* travel class */}
          <div className="py-1.5 px-2.5 flex-1 border-r">
            <p className="text-gray-500 pb-2">Travel Class</p>
            <div className="flex flex-row">
              <select
                required
                name="ticketclassName"
                id="ticketclassName"
                onChange={(e) => handleChange(e)}
                value={bookingData.ticketclassName || ''}
                className="outline-none p-2 w-full bg-gray-100 text-gray-600 rounded"
              >
                <option value="">Please select</option>
                <option>Business</option>
                <option>Economy</option>
              </select>
            </div>
          </div>

          <button
            onClick={(e) => handBook(e)}
            type="submit"
            className="bg-indigo-500 text-white px-8 py-1 space-x-2 text-center flex justify-center items-center cursor-pointer"
          >
            <FaPlus className="mr-2" />
            Book Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
