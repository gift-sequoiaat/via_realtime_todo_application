import PocketBase from 'pocketbase'

// Create PocketBase client instance
export const pb = new PocketBase('http://localhost:8080')

// Export commonly used collections
export const collections = {
  users: pb.collection('users'),
  todos: pb.collection('todos')
}

export default pb
