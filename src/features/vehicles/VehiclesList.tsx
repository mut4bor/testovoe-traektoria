import { useState } from 'react';
import { useGetVehiclesQuery, useDeleteVehicleMutation } from './vehiclesApi';

export const VehiclesList = () => {
  const { data: vehicles, isLoading } = useGetVehiclesQuery();
  const [deleteVehicle] = useDeleteVehicleMutation();
  const [sortKey, setSortKey] = useState<'year' | 'price' | null>(null);

  if (isLoading) return <p>Loading...</p>;

  const sortedVehicles = vehicles
    ? [...vehicles].sort((a, b) => (sortKey ? a[sortKey] - b[sortKey] : 0))
    : [];

  return (
    <div className="p-4">
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setSortKey('year')}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Sort by Year
        </button>
        <button
          onClick={() => setSortKey('price')}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Sort by Price
        </button>
      </div>

      <table className="table-auto w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th>Name</th>
            <th>Model</th>
            <th>Year</th>
            <th>Price</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {sortedVehicles.map(v => (
            <tr key={v.id} className="text-center border-b">
              <td>{v.name}</td>
              <td>{v.model}</td>
              <td>{v.year}</td>
              <td>{v.price}</td>
              <td>
                <button
                  onClick={() => deleteVehicle(v.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
