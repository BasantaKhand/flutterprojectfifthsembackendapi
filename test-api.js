const axios = require('axios');
const colors = require('colors');

const BASE_URL = 'http://localhost:3000/api/v1';
let authToken = '';
let testUserId = '';


// Test results tracking
const results = {
  passed: 0,
  failed: 0,
  errors: []
};

// Helper function to print test results
function logTest(name, success, error = null) {
  if (success) {
    console.log(`✅ ${name}`.green);
    results.passed++;
  } else {
    console.log(`❌ ${name}`.red);
    if (error) {
      console.log(`   Error: ${error.message}`.yellow);
      if (error.response?.data) {
        console.log(`   Response: ${JSON.stringify(error.response.data)}`.yellow);
      }
    }
    results.failed++;
    results.errors.push({ test: name, error: error?.message || 'Unknown error' });
  }
}



async function testUserEndpoints() {
  console.log('\n👨‍🎓 Testing User Endpoints...'.cyan.bold);

  // Create User
  try {
    const res = await axios.post(`${BASE_URL}/users`, {
      name: 'Test User',
      username: 'testuser' + Date.now(),
      email: `test${Date.now()}@example.com`,
      password: 'password123',
      phoneNumber: '+1234567890'
    });
    testUserId = res.data.data._id;
    logTest('POST /users - Create user', true);
  } catch (error) {
    logTest('POST /users - Create user', false, error);
  }

  // Login User
  try {
    const loginEmail = `test${Date.now() - 1000}@example.com`;
    const res = await axios.post(`${BASE_URL}/users/login`, {
      email: loginEmail,
      password: 'password123'
    });
    authToken = res.data.token;
    logTest('POST /users/login - User login', true);
  } catch (error) {
    // Try with a previously created user
    logTest('POST /users/login - User login', false, error);
  }

  // Get All users
  try {
    await axios.get(`${BASE_URL}/users`);
    logTest('GET /users - Get all users', true);
  } catch (error) {
    logTest('GET /users - Get all users', false, error);
  }

  // Get User by ID
  if (testUserId) {
    try {
      await axios.get(`${BASE_URL}/users/${testUserId}`);
      logTest('GET /users/:id - Get user by ID', true);
    } catch (error) {
      logTest('GET /users/:id - Get user by ID', false, error);
    }
  }

  // Update User (Protected)
  if (testUserId && authToken) {
    try {
      await axios.put(`${BASE_URL}/users/${testUserId}`, {
        name: 'Updated Test User'
      }, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      logTest('PUT /users/:id - Update user (protected)', true);
    } catch (error) {
      logTest('PUT /users/:id - Update user (protected)', false, error);
    }
  }

  // Delete User (Protected)
  if (testUserId && authToken) {
    try {
      await axios.delete(`${BASE_URL}/users/${testUserId}`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      logTest('DELETE /users/:id - Delete user (protected)', true);
    } catch (error) {
      logTest('DELETE /users/:id - Delete user (protected)', false, error);
    }
  }
}




// Main test runner
async function runAllTests() {
  console.log('🚀 Starting API Tests...'.cyan.bold);
  console.log(`Testing API at: ${BASE_URL}`.gray);
  console.log('=' . repeat(60));

  try {

    await testUserEndpoints();

  } catch (error) {
    console.error('Fatal error during testing:'.red, error.message);
  }

  // Print summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 Test Summary'.cyan.bold);
  console.log('='.repeat(60));
  console.log(`✅ Passed: ${results.passed}`.green);
  console.log(`❌ Failed: ${results.failed}`.red);
  console.log(`📈 Total: ${results.passed + results.failed}`);
  console.log(`📊 Success Rate: ${((results.passed / (results.passed + results.failed)) * 100).toFixed(2)}%`);

  if (results.errors.length > 0) {
    console.log('\n❌ Failed Tests Details:'.red.bold);
    results.errors.forEach((err, index) => {
      console.log(`${index + 1}. ${err.test}`.yellow);
      console.log(`   ${err.error}`.gray);
    });
  }

  console.log('\n' + '='.repeat(60));

  process.exit(results.failed > 0 ? 1 : 0);
}

// Check if server is running
async function checkServer() {
  try {
    await axios.get(`${BASE_URL}/users`);
    return true;
  } catch (error) {
    console.error('❌ Server is not running!'.red.bold);
    console.error(`   Please start your server with: npm run dev`.yellow);
    console.error(`   Error: ${error.message}`.gray);
    return false;
  }
}

// Start tests
(async () => {
  const serverRunning = await checkServer();
  if (serverRunning) {
    await runAllTests();
  } else {
    process.exit(1);
  }
})();
