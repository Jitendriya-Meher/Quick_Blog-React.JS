/* eslint-disable no-unused-vars */
import React from 'react'
import { assets } from '../../assets/assets';

const BlogTable = ({blog, fetchBlogs, index}) => {

    const {title, createdAt} = blog;
    const BlogData = new Date(createdAt);

  return (
    <tr className=' border-y border-gray-300'>

        <th className=' px-2 py-2'>
            {index}
        </th>

        <th className=' px-2 py-2 text-left'>
            {title}
        </th>

        <th className=' px-2 py-2 max-sm:hidden text-left'>
            {BlogData.toDateString()}
        </th>

        <th className=' px-2 py-2 max-sm:hidden'>
            <p className={`${blog.isPublished ? "text-green-800":" text-orange-700"}`}>
                {blog.isPublished ? "Published" : "Unpublished"}
            </p>
        </th>

        <td className=' px-2 py-4 flex text-xs gap-3'>

            <button className=' border px-2 py-0.5 mt-1 rounded cursor-pointer'>
                {blog.isPublished ? "Unpublished" : "Published"}
            </button>

            <img src={assets.cross_icon} className=' w-8 hover:scale-110 transition-all cursor-pointer' alt="" />

        </td>

    </tr>
  )
}

export default BlogTable