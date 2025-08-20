import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Post , NewPost } from '../ultility/type';

export const postsApi = createApi({
    reducerPath: 'postApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://jsonplaceholder.typicode.com/',
    }),
    tagTypes: ['Posts'],
    endpoints: (builder) => ({
        getPosts: builder.query<Post[], void>({
            query: () => ({
                url: 'posts',
                method: 'GET'
            }),
            providesTags: (result) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: "Posts" as const, id })),
                        { type: "Posts" as const, id: "PostList" }
                    ]
                    : [{ type: "Posts" as const, id: "LIST" }],
        }),
        addPost: builder.mutation({
            query: (newPost : NewPost) => ({
                url: 'posts',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: newPost,
            }),
            // Refetch list after add (JSONPlaceholder won't persist, see Bonus step below)
            invalidatesTags: [{ type: 'Posts' as const, id: 'PostList' }],
        }),
    }),
});

export const { useGetPostsQuery, useAddPostMutation } = postsApi;