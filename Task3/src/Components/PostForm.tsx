import React, { useState } from 'react';
import { useAddPostMutation } from '../../src/services/postService';
import styles from './PostForm.module.css';

const PostForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [addPost, { isLoading, isError, error, isSuccess }] = useAddPostMutation();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    try {
      await addPost({ title, body, userId: 1 }).unwrap();
      setTitle('');
      setBody('');
    } catch (err) {
      console.error('Add post failed:', err);
    }
  }

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <h2 className={styles.heading}>Add a New Post</h2>

      <input
        className={styles.input}
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className={styles.textarea}
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
      />

      <button className={styles.button} type="submit" disabled={isLoading}>
        {isLoading ? 'Adding...' : 'Add Post'}
      </button>

      {isError && (
        <p className={`${styles.status} ${styles.error}`}>
          {typeof error === 'object' ? JSON.stringify(error) : String(error)}
        </p>
      )}
      {isSuccess && (
        <p className={`${styles.status} ${styles.success}`}>Post added (demo)!</p>
      )}
    </form>
  );
};

export default PostForm;
