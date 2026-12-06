
import { Ref, computed, ref } from "vue";
import { useAnimalStore } from "@/stores/animal/animalStore";
import { Animal } from "@/core/management/animals/domain/Animal";
import { AnimalRace } from "@/core/management/animalRaces/domain/AnimalRace";
import { AnimalSpecies } from "@/core/management/animalSpecies/domain/AnimalSpecies";

type CatalogEntry = { id: string; name: string };

function catalogName(entries: unknown, id: string): string {
    return (entries as CatalogEntry[]).find((entry) => entry.id === id)?.name ?? id;
}

export function useAnimals(loading: Ref<boolean>, species: Ref<AnimalSpecies[]>, races: Ref<AnimalRace[]>) {
    const records = ref<Animal[]>([]);
    let latestRequest = 0;
    const store = useAnimalStore();
    const headers: Array<object> = [
        { title: 'Name', align: 'start', key: 'name'},
        { title: 'Species', key: 'species_id', },
        { title: 'Race', key: 'race_id', },
        { title: 'Age', key: 'age', },
        { title: 'Available', key: 'available', },
        { title: 'Actions', key: 'actions', sortable: false, }
    ];

    const animals = computed(() => records.value.map((animal) => ({
        id: animal.getId(),
        name: animal.getName(),
        species_id: catalogName(species.value, animal.getSpeciesId()),
        race_id: catalogName(races.value, animal.getRaceId()),
        age: animal.getAge(),
        available: animal.getAvailable() ? 'Yes' : 'No',
    })));

    async function reloadAnimals() {
        const request = ++latestRequest;
        loading.value = true;
        try {
            const response = await store.fetchAnimals();
            if (request === latestRequest) {
                records.value = response.animals;
            }
        } finally {
            if (request === latestRequest) {
                loading.value = false;
            }
        }
    }

    function removeAnimal(id: string) {
        records.value = records.value.filter((animal) => animal.getId() !== id);
    }

    return { headers, animals, reloadAnimals, removeAnimal };
}

export async function deleteAnimal(id: string) {
    return await useAnimalStore().deleteAnimal(id);
}