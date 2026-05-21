import { snazApi } from "./auth";
const leadExtension = snazApi.injectEndpoints({
  endpoints: (builder) => ({
    getLeadsList: builder.query({
      query: () => "/leads",
      providesTags: ["Lead"],
    }),
    getLeadById: builder.query({
      query: (id) => `/leads/${id}`,
      providesTags: (id) => [{ type: `Lead`, id }],
    }),
    deleteLead: builder.mutation({
      query: (id) => ({
        url: `/leads/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Lead"],
    }),
    editLead: builder.mutation({
      query: ({ id, lead }) => ({
        url: `/leads/${id}`,
        method: "PATCH",
        body: lead,
      }),
      invalidatesTags: ["Lead"],
    }),
    createLead: builder.mutation({
      query: (data) => ({
        url: `/leads`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Lead"],
    }),
  }),
});

export const {
  useCreateLeadMutation,
  useDeleteLeadMutation,
  useEditLeadMutation,
  useGetLeadsListQuery,
  useGetLeadByIdQuery,
} = leadExtension;
