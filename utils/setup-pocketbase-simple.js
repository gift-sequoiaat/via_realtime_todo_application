import dotenv from 'dotenv'
import PocketBase from 'pocketbase'

dotenv.config()

const POCKETBASE_URL = process.env.POCKETBASE_URL || 'http://localhost:8080'
const ADMIN_EMAIL = process.env.POCKETBASE_ADMIN_EMAIL
const ADMIN_PASSWORD = process.env.POCKETBASE_ADMIN_PASSWORD

const pb = new PocketBase(POCKETBASE_URL)

async function setupPocketBase() {
  try {
    console.log('🚀 Setting up PocketBase collections...')
    
    // Check if PocketBase is running
    try {
      await pb.health.check()
      console.log('✅ PocketBase is running')
    } catch (error) {
      throw new Error('PocketBase is not running. Please start it first.')
    }

    // Try to authenticate as admin
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      console.log('⚠️  No admin credentials provided in .env file')
      console.log('\n📋 Manual Setup Required:')
      console.log('1. Go to http://localhost:8080/_/')
      console.log('2. Create your first admin account')
      console.log('3. Add the credentials to utils/.env file:')
      console.log('   POCKETBASE_ADMIN_EMAIL=your_email')
      console.log('   POCKETBASE_ADMIN_PASSWORD=your_password')
      console.log('4. Run this script again')
      return
    }

    console.log('📝 Authenticating as admin...')
    try {
      await pb.admins.authWithPassword(ADMIN_EMAIL, ADMIN_PASSWORD)
      console.log('✅ Admin authentication successful')
    } catch (error) {
      console.log('❌ Admin authentication failed:', error.message)
      console.log('\n📋 Please check:')
      console.log('1. Your admin credentials in utils/.env file')
      console.log('2. That you have created an admin account at http://localhost:8080/_/')
      return
    }

    // Check if todos collection exists
    console.log('🔍 Checking if todos collection exists...')
    const collections = await pb.collections.getFullList()
    const todosCollection = collections.find(col => col.name === 'todos')

    if (todosCollection) {
      console.log('✅ Todos collection already exists')
    } else {
      console.log('📝 Creating todos collection...')
      
      // Create todos collection
      const todosCollectionData = {
        name: 'todos',
        type: 'base',
        system: false,
        schema: [
          {
            name: 'task',
            type: 'text',
            system: false,
            required: true,
            options: {
              min: null,
              max: null,
              pattern: ''
            }
          },
          {
            name: 'completed',
            type: 'bool',
            system: false,
            required: false,
            options: {
              defaultValue: false
            }
          },
          {
            name: 'user',
            type: 'relation',
            system: false,
            required: true,
            options: {
              collectionId: '_pb_users_auth_',
              cascadeDelete: true,
              minSelect: null,
              maxSelect: 1,
              displayFields: null
            }
          }
        ],
        indexes: [],
        listRule: '@request.auth.id != "" && @request.auth.id = user',
        viewRule: '@request.auth.id != "" && @request.auth.id = user',
        createRule: '@request.auth.id != "" && @request.auth.id = user',
        updateRule: '@request.auth.id != "" && @request.auth.id = user',
        deleteRule: '@request.auth.id != "" && @request.auth.id = user'
      }

      await pb.collections.create(todosCollectionData)
      console.log('✅ Todos collection created successfully')
    }

    console.log('🎉 PocketBase setup completed successfully!')
    console.log('\n📋 Next steps:')
    console.log('1. Start your React app: npm run dev')
    console.log('2. Go to http://localhost:5173')
    console.log('3. Sign up for a new account')
    console.log('4. Start creating todos!')

  } catch (error) {
    console.error('❌ Error setting up PocketBase:', error.message)
    
    if (error.message.includes('Failed to fetch')) {
      console.log('\n💡 Make sure PocketBase is running on', POCKETBASE_URL)
      console.log('   You can start it with: ./pocketbase serve --http=0.0.0.0:8080')
    }
  }
}

// Run the setup
setupPocketBase()
