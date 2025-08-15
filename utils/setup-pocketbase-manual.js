import dotenv from 'dotenv'
import PocketBase from 'pocketbase'

dotenv.config()

const POCKETBASE_URL = process.env.POCKETBASE_URL || 'http://localhost:8080'

const pb = new PocketBase(POCKETBASE_URL)

async function manualSetup() {
  try {
    console.log('🚀 PocketBase Manual Setup Guide')
    console.log('================================')
    
    // Check if PocketBase is running
    try {
      await pb.health.check()
      console.log('✅ PocketBase is running on', POCKETBASE_URL)
    } catch (error) {
      console.log('❌ PocketBase is not running. Please start it first.')
      return
    }

    console.log('\n📋 Manual Setup Instructions:')
    console.log('1. Open PocketBase Admin: http://localhost:8080/_/')
    console.log('2. Log in with your admin credentials:')
    console.log('   Email: gift2@giftson.org')
    console.log('   Password: admin@123')
    console.log('\n3. Create the "todos" collection:')
    console.log('   - Click "Collections" in the left sidebar')
    console.log('   - Click "New collection"')
    console.log('   - Name: todos')
    console.log('   - Type: Base')
    console.log('\n4. Add these fields to the todos collection:')
    console.log('   - task (Text, Required)')
    console.log('   - completed (Bool, Default: false)')
    console.log('   - user (Relation, Collection: users, Required)')
    console.log('   - created (Date, Auto)')
    console.log('\n5. Set API Rules for todos collection:')
    console.log('   - List rule: @request.auth.id != "" && @request.auth.id = user')
    console.log('   - View rule: @request.auth.id != "" && @request.auth.id = user')
    console.log('   - Create rule: @request.auth.id != "" && @request.auth.id = user')
    console.log('   - Update rule: @request.auth.id != "" && @request.auth.id = user')
    console.log('   - Delete rule: @request.auth.id != "" && @request.auth.id = user')
    console.log('\n6. Save the collection')
    console.log('\n7. Check if users collection has "name" field:')
    console.log('   - Go to Collections > users')
    console.log('   - If "name" field is missing, add it (Text, Required)')
    console.log('\n✅ After completing these steps, your todo app will work!')
    console.log('\n📋 Next steps:')
    console.log('1. Start your React app: npm run dev')
    console.log('2. Go to http://localhost:5173')
    console.log('3. Sign up for a new account')
    console.log('4. Start creating todos!')

  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

// Run the manual setup guide
manualSetup()
