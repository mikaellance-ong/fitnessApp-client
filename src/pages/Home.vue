<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col mt-5 pt-5 text-center mx-auto">
                <h1>Welcome to the Fitness App</h1>
                <p>Manage your workouts now!</p>
                <router-link class="btn btn-primary" :to="{name: 'Workouts'}">Check your workouts!</router-link>
            </div>
        </div>
    </div>
</template>