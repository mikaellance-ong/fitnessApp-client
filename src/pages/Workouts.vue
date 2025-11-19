<script setup>
	import { ref, watch, onBeforeMount } from 'vue';
    import { useGlobalStore } from '../stores/global.js';
    import { useRouter } from 'vue-router';
    import { Notyf } from "notyf";
    import api from '../api.js';

    import AddWorkout from "../components/AddWorkout.vue";
    import WorkoutCard from "../components/WorkoutCard.vue";

    const router = useRouter();

    const { user } = useGlobalStore();

    const workouts = ref([]);

    const notyf = new Notyf();

    watch(() => user.email, async () => {
    	if(user.email)
    	{
    		const { data } = await api.get('/workouts/getMyWorkouts');
    		workouts.value = data.workouts;
    	}
    }, { immediate: true })

    const refetchWorkouts = async () => {
        const { data } = await api.get('/workouts/getMyWorkouts');
        workouts.value = data.workouts;
    };

    onBeforeMount(() => {
        if(!user?.email){
        	notyf.error('Login to see your workouts.');
            router.push({path: '/login'})
        }
    });
</script>


<template>
	<h1 class="text-center mt-5">My Workouts</h1>

    <div class="row mt-3">
    	<AddWorkout class="workoutBtn btn" @status-updated="refetchWorkouts" />
        <WorkoutCard v-for="workout in workouts" :key="workout._id" :workoutData="workout" @status-updated="refetchWorkouts" />
    </div>
</template>