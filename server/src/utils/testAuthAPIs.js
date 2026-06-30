const axios = require('axios');

const API_BASE_URL = 'http://localhost:3000/api/auth';

// Test data
const testUser = {
  name: 'Test User',
  email: 'testuser123@example.com',
  password: 'TestPassword123',
  confirmPassword: 'TestPassword123'
};

async function testSignup() {
  console.log('\n🔍 Testing SIGNUP API...');
  console.log('='.repeat(50));
  
  try {
    console.log('📝 Attempting to create user:', {
      name: testUser.name,
      email: testUser.email,
      password: '***hidden***'
    });

    const response = await axios.post(`${API_BASE_URL}/signup`, testUser);
    
    console.log('✅ SIGNUP SUCCESS!');
    console.log('📦 Response Status:', response.status);
    console.log('📋 Response Data:', JSON.stringify(response.data, null, 2));
    
    return response.data;
  } catch (error) {
    console.log('❌ SIGNUP FAILED!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('📋 Error:', error.message);
    }
    return null;
  }
}

async function testSignin() {
  console.log('\n🔍 Testing SIGNIN API...');
  console.log('='.repeat(50));
  
  try {
    const loginData = {
      email: testUser.email,
      password: testUser.password
    };

    console.log('🔐 Attempting to login with:', {
      email: loginData.email,
      password: '***hidden***'
    });

    const response = await axios.post(`${API_BASE_URL}/login`, loginData);
    
    console.log('✅ SIGNIN SUCCESS!');
    console.log('📦 Response Status:', response.status);
    console.log('📋 Response Data:', JSON.stringify(response.data, null, 2));
    
    return response.data;
  } catch (error) {
    console.log('❌ SIGNIN FAILED!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('📋 Error:', error.message);
    }
    return null;
  }
}

async function testSigninWithWrongPassword() {
  console.log('\n🔍 Testing SIGNIN with WRONG PASSWORD...');
  console.log('='.repeat(50));
  
  try {
    const loginData = {
      email: testUser.email,
      password: 'WrongPassword123'
    };

    console.log('🔐 Attempting to login with wrong password');

    const response = await axios.post(`${API_BASE_URL}/login`, loginData);
    
    console.log('⚠️ UNEXPECTED SUCCESS! This should have failed.');
    console.log('📦 Response Status:', response.status);
    console.log('📋 Response Data:', JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.log('✅ CORRECTLY FAILED with wrong password!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

async function testDuplicateSignup() {
  console.log('\n🔍 Testing DUPLICATE SIGNUP...');
  console.log('='.repeat(50));
  
  try {
    console.log('📝 Attempting to create duplicate user');

    const response = await axios.post(`${API_BASE_URL}/signup`, testUser);
    
    console.log('⚠️ UNEXPECTED SUCCESS! Duplicate should have been rejected.');
    console.log('📦 Response Status:', response.status);
    console.log('📋 Response Data:', JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.log('✅ CORRECTLY REJECTED duplicate signup!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

async function testInvalidEmailSignup() {
  console.log('\n🔍 Testing INVALID EMAIL SIGNUP...');
  console.log('='.repeat(50));
  
  try {
    const invalidUser = {
      ...testUser,
      email: 'invalid-email'
    };

    console.log('📝 Attempting to create user with invalid email');

    const response = await axios.post(`${API_BASE_URL}/signup`, invalidUser);
    
    console.log('⚠️ UNEXPECTED SUCCESS! Invalid email should have been rejected.');
    console.log('📦 Response Status:', response.status);
    console.log('📋 Response Data:', JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.log('✅ CORRECTLY REJECTED invalid email!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

async function testWeakPasswordSignup() {
  console.log('\n🔍 Testing WEAK PASSWORD SIGNUP...');
  console.log('='.repeat(50));
  
  try {
    const weakUser = {
      ...testUser,
      email: 'weakpassword@example.com',
      password: 'weak',
      confirmPassword: 'weak'
    };

    console.log('📝 Attempting to create user with weak password');

    const response = await axios.post(`${API_BASE_URL}/signup`, weakUser);
    
    console.log('⚠️ UNEXPECTED SUCCESS! Weak password should have been rejected.');
    console.log('📦 Response Status:', response.status);
    console.log('📋 Response Data:', JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.log('✅ CORRECTLY REJECTED weak password!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

async function testAuthProtectedRoute(token) {
  console.log('\n🔍 Testing PROTECTED ROUTE with token...');
  console.log('='.repeat(50));
  
  try {
    console.log('🔐 Attempting to access /me endpoint with token');

    const response = await axios.get(`${API_BASE_URL}/me`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ PROTECTED ROUTE SUCCESS!');
    console.log('📦 Response Status:', response.status);
    console.log('📋 Response Data:', JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.log('❌ PROTECTED ROUTE FAILED!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('📋 Error:', error.message);
    }
  }
}

async function runAllTests() {
  console.log('🚀 Starting Authentication API Tests...');
  console.log('Server should be running on http://localhost:3000');
  console.log('='.repeat(70));
  
  // Wait a moment to ensure server is ready
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Test signup
  const signupResult = await testSignup();
  
  // Test signin
  const signinResult = await testSignin();
  
  // Test signin with wrong password
  await testSigninWithWrongPassword();
  
  // Test duplicate signup
  await testDuplicateSignup();
  
  // Test invalid email signup
  await testInvalidEmailSignup();
  
  // Test weak password signup
  await testWeakPasswordSignup();
  
  // Test protected route if we have a token
  if (signinResult && signinResult.token) {
    await testAuthProtectedRoute(signinResult.token);
  }
  
  console.log('\n🏁 All tests completed!');
  console.log('='.repeat(70));
}

// Run the tests
runAllTests().catch(console.error);