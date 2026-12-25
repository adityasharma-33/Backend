import {string, z} from 'zod';
export const AddCereals_Schema = z.object({
    cereal_name : z.string().min(3,"cereal name must be at leat 3 characters").max(100,"cereal name must be less than 100 characters"),
    image_url : z.string()
})

export const UpdateCereals_Schema = z.object({
  cereal_name : z.string().min(3,"cereal name must be at leat 3 characters").max(100,"cereal name must be less than 100 characters").optional(),
    image_url : z.string().optional()
}).refine(
    (data)=> Object.keys(data).length > 0,
    "At least one field is required"
)

export const Cereal_Varitey_Schema = z.object({
    varitey_name : string().min(3,"cereal varitey name must be at least 3 character").max(100,"cereal name must be less  than 100 characters"),
    image_url : string(),
    quantity : z.number().positive().min(1,"min quantity should be greater than 0"),
    cerealId : z.string()
})

export const Cereal_Varitey_Update_Schema = z.object({
    varitey_name : string().min(3,"cereal varitey name must be at least 3 character").max(100,"cereal name must be less  than 100 characters"),
    image_url : string(),
    quantity : z.number().positive().min(1,"min quantity should be greater than 0"),
})