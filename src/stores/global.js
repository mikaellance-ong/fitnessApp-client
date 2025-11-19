import { defineStore } from 'pinia';
import { reactive } from 'vue';
import api from '../api';

export const useGlobalStore = defineStore('global', () => {
  // --- User state ---
  const user = reactive({
    token: localStorage.getItem('token'),
    email: null
  });

  // --- User functions ---
  async function getUserDetails(token) {
    if (!token) 
    {
      user.token = null;
      user.firstName = null;
      user.lastName = null;
      user.email = null;
      user.mobileNo = null;
      return;
    }

    try {
      const { data } = await api.get('/users/details');
      	user.token = token;
        user.firstName = data.user.firstName;
        user.lastName = data.user.lastName;
      	user.email = data.user.email;
        user.mobileNo = data.user.mobileNo;
    } catch (err) {
      console.error('Failed to get user details:', err);

      user.token = null;
      user.email = null;
    }
  }

  return {
    user,
    getUserDetails
  };
});