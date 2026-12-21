import {z} from 'zod';
export const AddCereals_Schema = z.object({
    cereal_name : z.string().min(3,"cereal name must be at leat 3 characters").max(100,"cerea name must be be less than 100 characters"),
    image_url : z.string()
})