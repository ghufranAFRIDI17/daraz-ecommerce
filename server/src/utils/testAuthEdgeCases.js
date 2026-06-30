const axios = require('axios');

const API_BASE_URL = 'http://localhost:3000/api/auth';

async function testPasswordMismatch() {
  console.log('🔍 Testing SIGNUP with password mismatch...');
  console.log('='.repeat(50));
  
  try {
    const mismatchUser = {
      name: 'Mismatch User',
      email: 'mismatch@example.com',
      password: 'Password123',
      confirmPassword: 'Different123'
    };

    const response = await axios.post(`${API_BASE_URL}/signup`, mismatchUser);
    console.log('⚠️ UNEXPECTED SUCCESS! Password mismatch should have been rejected.');
    console.log('📦 Response:', response.data);
    
  } catch (error) {
    console.log('✅ CORRECTLY REJECTED password mismatch!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', error.response.data);
    } else {
      console.log('📋 Error:', error.message);
    }
  }
}

async function testEmptyFields() {
  console.log('\n🔍 Testing SIGNUP with empty fields...');
  console.log('='.repeat(50));
  
  try {
    const emptyUser = {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    };

    const response = await axios.post(`${API_BASE_URL}/signup`, emptyUser);
    console.log('⚠️ UNEXPECTED SUCCESS! Empty fields should have been rejected.');
    console.log('📦 Response:', response.data);
    
  } catch (error) {
    console.log('✅ CORRECTLY REJECTED empty fields!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('📋 Error:', error.message);
    }
  }
}

async function testLoginWithNonexistentUser() {
  console.log('\n🔍 Testing LOGIN with nonexistent user...');
  console.log('='.repeat(50));
  
  try {
    const nonexistentUser = {
      email: 'nonexistent@example.com',
      password: 'Password123'
    };

    const response = await axios.post(`${API_BASE_URL}/login`, nonexistentUser);
    console.log('⚠️ UNEXPECTED SUCCESS! Nonexistent user should have been rejected.');
    console.log('📦 Response:', response.data);
    
  } catch (error) {
    console.log('✅ CORRECTLY REJECTED nonexistent user!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', error.response.data);
    } else {
      console.log('📋 Error:', error.message);
    }
  }
}

async function testProtectedRouteWithoutToken() {
  console.log('\n🔍 Testing PROTECTED ROUTE without token...');
  console.log('='.repeat(50));
  
  try {
    const response = await axios.get(`${API_BASE_URL}/me`);
    console.log('⚠️ UNEXPECTED SUCCESS! Request without token should have been rejected.');
    console.log('📦 Response:', response.data);
    
  } catch (error) {
    console.log('✅ CORRECTLY REJECTED request without token!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', error.response.data);
    } else {
      console.log('📋 Error:', error.message);
    }
  }
}

async function testProtectedRouteWithInvalidToken() {
  console.log('\n🔍 Testing PROTECTED ROUTE with invalid token...');
  console.log('='.repeat(50));
  
  try {
    const response = await axios.get(`${API_BASE_URL}/me`, {
      headers: {
        'Authorization': 'Bearer invalid_token_here'
      }
    });
    console.log('⚠️ UNEXPECTED SUCCESS! Invalid token should have been rejected.');
    console.log('📦 Response:', response.data);
    
  } catch (error) {
    console.log('✅ CORRECTLY REJECTED invalid token!');
    if (error.response) {
      console.log('📦 Error Status:', error.response.status);
      console.log('📋 Error Data:', error.response.data);
    } else {
      console.log('📋 Error:', error.message);
    }
  }
}

async function runEdgeCaseTests() {
  console.log('🧪 Starting Edge Case Tests for Authentication APIs...');
  console.log('='.repeat(70));
  
  await testPasswordMismatch();
  await testEmptyFields();
  await testLoginWithNonexistentUser();
  await testProtectedRouteWithoutToken();
  await testProtectedRouteWithInvalidToken();
  
  console.log('\n🏁 All edge case tests completed!');
  console.log('='.repeat(70));
}

runEdgeCaseTests().catch(console.error);