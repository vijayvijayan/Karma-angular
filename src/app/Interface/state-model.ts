import { countryModel } from "./country-model"

export interface stateModel
{
    stateId?:number
    stateName?:string
      countryId: number
  country: countryModel
}