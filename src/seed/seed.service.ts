import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { PokeResponse } from './interfaces/poke-response.interface';
import { InjectModel } from '@nestjs/mongoose';
import { Pokemon } from '../pokemon/entities/pokemon.entity';
import { Model } from 'mongoose';
import { CreatePokemonDto } from '../pokemon/dto/create-pokemon.dto';

@Injectable()
export class SeedService {
  private readonly axios: AxiosInstance = axios.create();

  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,
  ) {}

  async executeSeed() {
    // Borramos toda la tabla pokemon
    await this.pokemonModel.deleteMany({});

    // Consultamos datos a la API, el limite especifica cant. de registros
    const { data } = await this.axios.get<PokeResponse>(
      'https://pokeapi.co/api/v2/pokemon?limit=100',
    );

    const insertPromisesArray: Promise<unknown>[] = [];

    data.results.forEach(({ name, url }) => {
      // Obtenemos el numero de la URL
      const segments = url.split('/');
      const no: number = +segments[segments.length - 2];

      // await this.pokemonModel.create({ name, no }); Forma lenta de hacerla

      // Se crea una promesa de insercion
      insertPromisesArray.push(this.pokemonModel.create({ name, no }));
    });

    //De forma más eficiente, insertamos todos los datos en paralelo
    await Promise.all(insertPromisesArray);

    return 'Seed executed';
  }
}
