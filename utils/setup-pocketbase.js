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
    
    // Authenticate as admin
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error('POCKETBASE_ADMIN_EMAIL and POCKETBASE_ADMIN_PASSWORD must be set in .env file')
    }

    console.log('📝 Authenticating as admin...')
    await pb.admins.authWithPassword(ADMIN_EMAIL, ADMIN_PASSWORD)
    console.log('✅ Admin authentication successful')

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

    // Check if users collection has the required fields
    console.log('🔍 Checking users collection...')
    const usersCollection = collections.find(col => col.name === 'users')
    
    if (usersCollection) {
      const hasNameField = usersCollection.schema.some(field => field.name === 'name')
      
      if (!hasNameField) {
        console.log('📝 Adding name field to users collection...')
        
        // Add name field to users collection
        const updatedSchema = [
          ...usersCollection.schema,
          {
            name: 'name',
            type: 'text',
            system: false,
            required: true,
            options: {
              min: null,
              max: null,
              pattern: ''
            }
          }
        ]

        await pb.collections.update(usersCollection.id, {
          schema: updatedSchema
        })
        console.log('✅ Name field added to users collection')
      } else {
        console.log('✅ Users collection already has name field')
      }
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
    
    if (error.message.includes('Invalid login credentials')) {
      console.log('\n💡 Check your POCKETBASE_ADMIN_EMAIL and POCKETBASE_ADMIN_PASSWORD in .env file')
    }
    
    process.exit(1)
  }
}

// Run the setup
setupPocketBase()
