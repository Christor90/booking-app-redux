import { useDispatch, useSelector } from 'react-redux';

import { MdDelete } from 'react-icons/md';
import { deleteBooking } from '../redux/actions';

const Table = () => {
  const data = useSelector((state) => state.data);
  const dispatch = useDispatch();
  console.log('Current data in table:', data);

  const handleDelete = (id) => {
    console.log('Deleting ID:', id, 'Type:', typeof id);
    dispatch(deleteBooking(id));
  };

  return (
    <>
      {data.length > 0 && (
        <div className="max-w-6xl mx-auto mt-5 bg-white">
          <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-500">
            <table className="table">
              <thead>
                <tr className="border">
                  <th className="text-gray-500">DESTINATION FROM</th>
                  <th className="text-gray-500">DESTINATION TO</th>
                  <th className="text-gray-500">JOURNEY DATE</th>
                  <th className="text-gray-500">GUESTS</th>
                  <th className="text-gray-500">TRAVEL CLASS</th>
                  <th className="text-gray-500">DELETE</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={item.id || index} className="border">
                    <th className="text-gray-500">{item.from}</th>
                    <td className="text-gray-500">{item.to}</td>
                    <td className="text-gray-500">{item.date}</td>
                    <td className="text-gray-500">{item.guests}</td>
                    <td className="text-gray-500">{item.ticketclassName}</td>
                    <td>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="btn-xs bg-red-500 text-white p-2 rounded hover:bg-red-600"
                      >
                        <MdDelete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default Table;
