<script setup>
	import { onBeforeMount } from 'vue';
	import { useGlobalStore } from '../stores/global';
	import { useRouter } from 'vue-router';

    const router = useRouter();

    // Obtain user's details
	const { getUserDetails }  = useGlobalStore();

	// Clears local storage of user before logging out and directing user to login
	onBeforeMount(()=>{
		getUserDetails(null);
		localStorage.clear();

		router.push({path: "/"});
	})
</script>

<template>
</template>