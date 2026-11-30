import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { PokeResponse } from './interfaces/poke-response.interface';
import { InjectModel } from '@nestjs/mongoose';
import { Pokemon } from '../pokemon/entities/pokemon.entity';
import { Model } from 'mongoose';
import { CreatePokemonDto } from '../pokemon/dto/create-pokemon.dto';
import { AxiosAdapter } from '../common/adapters/axios.adapter';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,

    private readonly http: AxiosAdapter,
  ) {}

  async executeSeed() {
    // Borramos toda la tabla pokemon
    await this.pokemonModel.deleteMany({});

    // Consultamos datos a la API, el limite especifica cant. de registros
    const data = await this.http.get<PokeResponse>(
      'https://pokeapi.co/api/v2/pokemon?limit=650',
    );

    const pokemonToInsert: { name: string; no: number }[] = [];

    data.results.forEach(({ name, url }) => {
      // Obtenemos el numero de la URL
      const segments = url.split('/');
      const no: number = +segments[segments.length - 2];

      // Se insertan los registros al arreglo
      pokemonToInsert.push({ name, no });
    });

    //De forma más eficiente, insertamos todos los datos
    await this.pokemonModel.insertMany(pokemonToInsert);

    return 'Seed executed';
  }
}
