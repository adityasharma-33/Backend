import { Decimal } from "@prisma/client/runtime/index-browser"

export type UpdateCerealData = {
    cereal_name? : string,
    image_url? : string
}

export type UpdateCerealVariteyData = {
    varitey_name? : string,
    image_url? : string,
    quantity? : Decimal,
}