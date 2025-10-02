import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://ofc-test-01.tspb.su/test-task/',
  }),
  tagTypes: ['Vehicles'],
  endpoints: () => ({}),
});
