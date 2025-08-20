import React from 'react';
import { useGetPostsQuery } from '../services/postService';
import type { Post } from '../../src/ultility/type';
import styles from './PostList.module.css';

const PostList: React.FC = () => {
    const { data, isLoading, isError, error, refetch } = useGetPostsQuery();

    if (isLoading) {
        return (<div className={styles.container}>Loading...</div>);
    }
    if (isError) {
        return <div className={styles.container} >Error: {JSON.stringify(error)} </div>;
    }

    return (
        <>
            <div className={styles.header}>
                <h2>Post List</h2>
                <button className={styles.refreshBtn}  onClick={() => refetch()}>Refresh</button>
            </div>

            <ul className={styles.list}>
                {/* // The list is too long , only show the first (latest) 10 posts */}
                {(data ?? []).slice(0, 10).map((post: Post) => (
                    <li
                        key={post.id}
                        className={styles.item}
                    >
                        <h3  className={styles.title}>{post.title}</h3>
                        <p  className={styles.body}>{post.body}</p>
                    </li>
                ))}
            </ul>
        </>
    )


}

export default PostList;