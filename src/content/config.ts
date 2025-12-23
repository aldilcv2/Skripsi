import { defineCollection, z } from 'astro:content';

const productsCollection = defineCollection({
    schema: z.object({
        title: z.string(),
        price: z.string(), // e.g., "Rp 50.000"
        description: z.string(),
        image: z.string().default('https://placehold.co/400x300'), // Placeholder image
        category: z.string().optional(),
        featured: z.boolean().default(false),
    }),
});

export const collections = {
    'products': productsCollection,
};
