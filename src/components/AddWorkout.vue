<script setup>
	import { ref, onBeforeMount } from "vue";
    import { Notyf } from "notyf";
    import { useRouter } from "vue-router";
    import { useGlobalStore } from "../stores/global";
    import { Modal } from "bootstrap";
    import api from "../api";

    const { user } = useGlobalStore();
    const notyf = new Notyf();
    const router = useRouter();
    
    const emit = defineEmits(["status-updated"]);

    // Refs
    const modalId = `addProductModal`;
    const modalRef = ref(null);
    let modalInstance = null;
    const isModalOpen = ref(false);
    const name = ref("");
    const duration = ref("");
    const isEnabled = ref(false);
    const isLoading = ref(false);

    const openModal = () => {
        if (!modalInstance) {
            modalInstance = new Modal(modalRef.value);
        }
        modalInstance.show();
        isModalOpen.value = true;
    };

    const hideModal = () => {
        if (modalInstance) modalInstance.hide();
        isModalOpen.value = false;
    };

    async function addWorkout () {
    	const workout = {
    		name: name.value,
    		duration: duration.value
    	};

    	try {
    		isLoading.value = true;
    		const response = await api.post('/workouts/addWorkout', workout)

    		if (response.status === 201)
            {
            	notyf.success("Workout created successfully!");
            }
            else
            {
            	notyf.error("Error creating workout.");
            }
            
            emit("status-updated");
            hideModal();
    	} catch (err) {
            console.error(err);
            notyf.error("Failed to create workout.");
        } finally {
            isLoading.value = false;
        }
    }
</script>

<template>
	<div>
        <button class="btn btn-primary mb-3" @click="openModal">Add Workout</button>

        <!-- Modal -->
        <div class="modal fade" :id="modalId" tabindex="-1" aria-labelledby="addWorkoutModalLabel" :inert="!isModalOpen" ref="modalRef">
            <div class="modal-dialog">
                <div class="modal-content">
                    <form id="addProductForm" @submit.prevent="addWorkout">
                        <div class="modal-header">
                            <h5 class="modal-title">Add Workout</h5>
                            <button type="button" class="btn-close" @click="hideModal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label for="workoutName" class="form-label">Name</label>
                                <input
                                    type="text"
                                    id="workoutName"
                                    class="form-control"
                                    v-model="name"
                                    required
                                />
                            </div>
                            <div class="mb-3">
                                <label for="workoutDuration" class="form-label">Duration</label>
                                <input
                                	type="text"
                                    id="workoutDuration"
                                    class="form-control"
                                    v-model="duration"
                                    required
                                />
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" @click="hideModal">
                                Cancel
                            </button>
                            <button type="submit" class="btn btn-primary" :disabled="isLoading">
                                {{ isLoading ? "Updating..." : "Save Changes" }}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>