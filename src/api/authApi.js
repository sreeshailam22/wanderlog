const BASE_URL = 'https://reqres.in/api';

/**
 * Perform login request
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<{token: string}>}
 */
export async function loginUser(email, password) {
  try {
    const response = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      // The error message from Reqres is inside data.error (e.g. "user not found" or "Missing password")
      throw new Error(data.error || 'Login failed. Please check your credentials.');
    }

    return data; // contains token
  } catch (error) {
    throw error;
  }
}

/**
 * Perform registration request
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<{id: number, token: string}>}
 */
export async function registerUser(email, password) {
  try {
    const response = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Registration failed. Only specific test emails are allowed on Reqres.');
    }

    return data; // contains id and token
  } catch (error) {
    throw error;
  }
}
