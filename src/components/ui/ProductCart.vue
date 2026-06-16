<template>
    <div
        class="max-w-sm overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <!-- Product Image -->
        <div class="relative overflow-hidden">
            <img :src="product.image" :alt="product.title"
                class="h-64 w-full object-cover transition duration-300 hover:scale-105" />

            <!-- Badge -->
            <span v-if="product.discount"
                class="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
                -{{ product.discount }}%
            </span>
        </div>

        <!-- Product Info -->
        <div class="p-5">
            <!-- Category -->
            <p class="mb-2 text-sm text-blue-600">
                {{ product.category }}
            </p>

            <!-- Title -->
            <h3 class="line-clamp-2 text-lg font-bold text-gray-800">
                {{ product.title }}
            </h3>

            <!-- Rating -->
            <div class="mt-3 flex items-center gap-1">
                <i v-for="star in 5" :key="star" class="fa-solid fa-star text-yellow-400"></i>

                <span class="ml-2 text-sm text-gray-500">
                    ({{ product.rating }})
                </span>
            </div>

            <!-- Price -->
            <div class="mt-4 flex items-center gap-3">
                <span class="text-2xl font-bold text-gray-900">
                    ${{ product.price }}
                </span>

                <span v-if="product.oldPrice" class="text-sm text-gray-400 line-through">
                    ${{ product.oldPrice }}
                </span>
            </div>

            <!-- Buttons -->
            <div class="mt-6 flex gap-3">
                <button
                    class="flex-1 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700">
                    Add to Cart
                </button>

                <button class="rounded-xl border border-gray-200 px-4 py-3 text-gray-600 transition hover:bg-gray-100">
                    <i class="fa-regular fa-heart"></i>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    product: {
        type: Object,
        required: true,
    },
});
</script>