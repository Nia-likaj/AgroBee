import React from 'react'

type Props = { params: { slug: string } }

export default async function PostPage({ params }: Props) {
  const { slug } = params
  // TODO: fetch post by slug via PostsService
  return (
    <div>
      <h1>Post: {slug}</h1>
      <p>Post detail placeholder.</p>
    </div>
  )
}
