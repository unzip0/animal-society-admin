import { Response } from "../../../shared/domain/response/Response";

export interface AnimalResponse extends Response
{
    data: {
        id: string;
        name: string;
        species_id: string;
        race_id: string;
        age: number;
        available: boolean;
    }[];
}
