import React, { useEffect } from 'react'
import PostCard from '../components/PostCard'
import { useDispatch, useSelector } from 'react-redux'
import { setPosts } from '../store/Slices/postSlice'
import {fetchPosts} from '../api/post'

const ListPage = () => {
  const dispatch = useDispatch()
  const posts = useSelector((state) => state.post.posts)
  console.log(posts);

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchPosts();
      console.log(data);
      dispatch(setPosts(data))
    };

    loadData();
  }, []);
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {posts.length > 0 ? (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <p className="text-center w-full">Loading posts...</p>
        )}

      </div>
    </div>
  )
}

export default ListPage