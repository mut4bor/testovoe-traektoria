import { api } from '@/app/api';

export interface Vehicle {
  id: number;
  name: string;
  model: string;
  year: number;
  color: string;
  price: number;
  latitude: number;
  longitude: number;
}

export const vehiclesApi = api.injectEndpoints({
  endpoints: builder => ({
    getVehicles: builder.query<Vehicle[], void>({
      query: () => 'vehicles',
      providesTags: ['Vehicles'],
    }),
    createVehicle: builder.mutation<Vehicle, Partial<Vehicle>>({
      query: vehicle => ({
        url: 'vehicles',
        method: 'POST',
        body: vehicle,
      }),
      invalidatesTags: ['Vehicles'],
    }),
    updateVehicle: builder.mutation<Vehicle, Partial<Vehicle>>({
      query: vehicle => ({
        url: `vehicles/${vehicle.id}`,
        method: 'PUT',
        body: vehicle,
      }),
      invalidatesTags: ['Vehicles'],
    }),
    deleteVehicle: builder.mutation<{ success: boolean; id: number }, number>({
      query: id => ({
        url: `vehicles/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Vehicles'],
    }),
  }),
});

export const {
  useGetVehiclesQuery,
  useCreateVehicleMutation,
  useUpdateVehicleMutation,
  useDeleteVehicleMutation,
} = vehiclesApi;
