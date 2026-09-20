import { countryModel } from "./country-model";


export interface studentModel{
    id:number;
    name?:string;
    age?:number;
    countryId?:number;
    country?:countryModel
}