<script setup>
    import { ref, reactive } from "vue";
    import { Notyf } from "notyf";
    import api from "../api";

    import { Modal } from "bootstrap";

    
    const props = defineProps({
        workout: {
            type: Object,
            required: true,
        },
    });

    const emit = defineEmits(["status-updated"]);
    const notyf = new Notyf();

    // Refs
    const modalRef = ref(null);
    const modalId = `editProductModal-${props.workout._id}`;
    let modalInstance = null;
    const isModalOpen = ref(false);
    const isLoading = ref(false);

    const form = reactive({
        name: props.workout.name,
        duration: props.workout.duration,
    });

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

    const updateWorkout = async () => {
        try {
            isLoading.value = true;
            const token = localStorage.getItem("token");

            await api.patch(
                `/workouts/updateWorkout/${props.workout._id}`,
                {
                    name: form.name,
                    duration: form.duration
                },
            );

            notyf.success("Workout updated successfully!");
            emit("status-updated");
            hideModal();
        } catch (err) {
            console.error(err);
            notyf.error("Failed to update workout.");
        } finally {
            isLoading.value = false;
        }
    };
</script>

<template>
    <div>
        <!-- Edit Button -->
        <button class="btn btn-success" @click="openModal">Update</button>

        <!-- Modal -->
        <div class="modal fade" :id="modalId" tabindex="-1" aria-labelledby="editProductModalLabel" :inert="!isModalOpen" ref="modalRef">
            <div class="modal-dialog">
                <div class="modal-content">
                    <form id="editProductForm" @submit.prevent="updateWorkout">
                        <div class="modal-header">
                            <h5 class="modal-title">Update Workout</h5>
                            <button type="button" class="btn-close" @click="hideModal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label for="workoutName" class="form-label">Name</label>
                                <input
                                    type="text"
                                    id="workoutName"
                                    class="form-control"
                                    v-model="form.name"
                                    required
                                />
                            </div>
                            <div class="mb-3">
                                <label for="workoutDuration" class="form-label"
                                    >Description</label
                                >
                                <input
                                    type="text"
                                    id="workoutDuration"
                                    class="form-control"
                                    v-model="form.duration"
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