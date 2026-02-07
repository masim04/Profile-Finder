import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const githubApi = createApi({
  reducerPath: "githubApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.github.com/users/",
    prepareHeaders: (headers) => {
      headers.set("Accept", "application/vnd.github+json");
      headers.set(
        "Authorization",
        `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`
      );
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getUser: builder.query({
      query: (username) => username,
    }),
  }),
});

export const { useGetUserQuery } = githubApi;