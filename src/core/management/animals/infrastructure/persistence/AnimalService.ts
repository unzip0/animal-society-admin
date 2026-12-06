import { AnimalRepository } from "../../domain/AnimalRepository";
import { Animal } from "../../domain/Animal";
import { getAssociationAnimals, createAnimal, deleteAnimal } from "../../../../shared/infrastructure/axios/routes/HttpAnimalRouting";
import { ApiResponse } from "../../../../shared/infrastructure/response/ApiResponse";

export class AnimalService implements AnimalRepository
{
    async getAssociationAnimals(): Promise<Animal[]> {
        const response = await getAssociationAnimals();
        return response.data.data.map((animal) => new Animal(
            animal.id,
            animal.name,
            animal.species_id,
            animal.race_id,
            animal.age,
            animal.available,
        ));
    }

    async createAnimal(animal: Animal, file: File): Promise<ApiResponse> {
        return await createAnimal(animal, file);
    }

    async deleteAnimal(id: string): Promise<ApiResponse> {
        return await deleteAnimal(id);
    }
}