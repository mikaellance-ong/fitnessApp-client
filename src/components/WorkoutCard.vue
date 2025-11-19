<script setup>
    import { ref } from "vue";
    import { Notyf } from 'notyf';
    import { useRouter } from "vue-router";
    import api from '../api.js';
    import EditWorkout from './EditWorkout.vue';
    const router = useRouter()

    const notyf = new Notyf();

    const isLoading = ref(false);

    const emit = defineEmits(["status-updated"]);

    const props = defineProps({
        workoutData: { 
            type: Object, 
            required: true 
        }
    });

    const deleteWorkout = async () => {
        if (!confirm('Are you sure you want to delete this workout?')) return;

        try {
            isLoading.value = true;
            const response = await api.delete(`/workouts/deleteWorkout/${props.workoutData._id}`);
            if (response.status === 200) {
                notyf.success('Workout deleted successfully!');
                emit('status-updated');
            } else {
                notyf.error('Failed to delete workout.');
            }
        } catch (err) {
            console.error(err);
            notyf.error('Failed to delete workout.');
        } finally {
            isLoading.value = false;
        }
    };
</script>

<template>
    <div class="col-12 col-sm-6 col-md-6 col-lg-4 mb-4">
        <div class="card d-flex flex-column h-100">
            <div class="card-body">
                <h5 id="workoutCardTitle" class="card-title mb-4 text-primary text-center">{{ workoutData.name }}</h5>
                <p id="workoutCardDuration" class="card-text mb-4 text-align-justify"><strong>Duration:</strong> {{ workoutData.duration }}</p>
                <p id="workoutCardDateAdded" class="card-text mb-4 text-align-justify"><strong>Date Added:</strong> {{ workoutData.dateAdded }}</p>
                <p id="workoutCardstatus" class="card-text mb-4 text-start mt-auto"
                  :class="{
                    'text-warning': workoutData.status === 'pending',
                    'text-success': workoutData.status === 'completed',
                    'text-danger': workoutData.status === 'cancelled'
                  }"
                ><strong class="text-dark">Status:</strong> {{ workoutData.status }}
                </p>
            </div>
            <div class="card-footer d-flex justify-content-center">
                <EditWorkout class="btn" :workout="workoutData" @status-updated="$emit('status-updated')" />
                <button id="deleteBtn" class="btn btn-danger mt-2" @click="deleteWorkout">Delete</button>
                <!-- <button class="btn btn-primary w-100" @click="goToDetails(productData._id)">Details</button> -->
            </div>
        </div>
    </div>
</template>