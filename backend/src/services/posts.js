import { Post } from '../db/models/post.js'
import { User } from '../db/models/user.js'
import { getTotalLikes } from './events.js'
import { createMessage } from './messages.js'

export async function createPost(
  userId,
  { title, contents, tags, ingredients, imageUrl },
  io,
) {
  const post = new Post({
    title,
    author: userId,
    contents,
    tags,
    ingredients,
    imageUrl,
  })
  const savedPost = await post.save()

  const author = await User.findById(userId).select('username')
  const username = author?.username ?? 'Someone'

  await createMessage(
    {
      username,
      message: `Added a new recipe: ${savedPost.title}`,
      postId: savedPost._id.toString(),
      title: savedPost.title,
    },
    io,
  )

  return savedPost
}

async function listPosts(
  query = {},
  { sortBy = 'createdAt', sortOrder = 'descending' } = {},
) {
  const direction = sortOrder === 'ascending' ? 1 : -1

  if (sortBy === 'likes') {
    const posts = await Post.find(query)
    const postsWithLikes = await Promise.all(
      posts.map(async (post) => {
        const { likes } = await getTotalLikes(post._id)

        return { post, likes }
      }),
    )
    postsWithLikes.sort((a, b) => direction * (a.likes - b.likes))
    return postsWithLikes.map(({ post }) => post)
  }
  return await Post.find(query).sort({ [sortBy]: direction })
}

export async function listAllPosts(options) {
  return await listPosts({}, options)
}
export async function listPostsByAuthor(authorUsername, options) {
  const user = await User.findOne({ username: authorUsername })
  if (!user) return []
  return await listPosts({ author: user._id }, options)
}
export async function listPostsByTag(tags, options) {
  return await listPosts({ tags }, options)
}
export async function getPostById(postId) {
  return await Post.findById(postId)
}
export async function updatePost(
  userId,
  postId,
  { title, contents, tags, ingredients, imageUrl },
) {
  return await Post.findOneAndUpdate(
    { _id: postId, author: userId },
    { $set: { title, contents, tags, ingredients, imageUrl } },
    { new: true },
  )
}

export async function deletePost(userId, postId) {
  return await Post.deleteOne({ _id: postId, author: userId })
}
