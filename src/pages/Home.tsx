import { VehiclesList } from '../features/vehicles/VehiclesList';
import { VehicleMap } from '../features/vehicles/VehicleMap';

export const Home = () => (
  <div>
    <h1 className="text-2xl font-bold text-center m-4">Vehicles Dashboard</h1>
    <VehiclesList />
    <div className="mt-8">
      <VehicleMap />
    </div>
  </div>
);
