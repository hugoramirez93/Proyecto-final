import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { Game } from "../models/game.model";

@Injectable({
  providedIn: "root",
})
export class GameService {
  private games: Game[] = [
    {
      id: 1,
      title: "The Legend of Zelda: Breath of the Wild",
      description: "An open-world action-adventure game.",
      category: "Adventure",
      price: this.getRandomPrice(),
      imageUrl:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300",
    },
    {
      id: 2,
      title: "Elden Ring",
      description: "A dark fantasy action RPG.",
      category: "RPG",
      price: this.getRandomPrice(),
      imageUrl:
        "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80&w=300",
    },
    {
      id: 3,
      title: "Cyberpunk 2077",
      description: "An open-world, action-adventure story.",
      category: "RPG",
      price: this.getRandomPrice(),
      imageUrl:
        "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=300",
    },
    {
      id: 4,
      title: "Minecraft",
      description: "A game about placing blocks and going on adventures.",
      category: "Simulation",
      price: this.getRandomPrice(),
      imageUrl:
        "https://images.unsplash.com/photo-1587573089734-09cb69c0f2b4?auto=format&fit=crop&q=80&w=300",
    },
    {
      id: 5,
      title: "God of War Ragnarök",
      description: "Action-adventure game based on Norse mythology.",
      category: "Action",
      price: this.getRandomPrice(),
      imageUrl:
        "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=300",
    },
    {
      id: 6,
      title: "Super Mario Odyssey",
      description: "Join Mario on a massive, globe-trotting 3D adventure.",
      category: "Platformer",
      price: this.getRandomPrice(),
      imageUrl:
        "https://images.unsplash.com/photo-1560252118-63200ce88827?auto=format&fit=crop&q=80&w=300",
    },
  ];

  private gamesSubject = new BehaviorSubject<Game[]>(this.games);

  constructor() {}

  getGames(): Observable<Game[]> {
    return this.gamesSubject.asObservable();
  }

  addGame(game: Game): void {
    game.id =
      this.games.length > 0 ? Math.max(...this.games.map((g) => g.id)) + 1 : 1;
    if (!game.price) game.price = this.getRandomPrice();
    if (!game.imageUrl) game.imageUrl = "https://via.placeholder.com/300";

    this.games.push(game);
    this.gamesSubject.next(this.games);
  }

  updateGame(id: number, updatedGame: Game): void {
    const index = this.games.findIndex((g) => g.id === id);
    if (index !== -1) {
      this.games[index] = { ...updatedGame, id };
      this.gamesSubject.next(this.games);
    }
  }

  deleteGame(id: number): void {
    this.games = this.games.filter((g) => g.id !== id);
    this.gamesSubject.next(this.games);
  }

  private getRandomPrice(): number {
    return Math.floor(Math.random() * (70 - 20 + 1)) + 20;
  }
}
