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
        "https://i.blogs.es/15da49/zelda00/1366_2000.jpg",
    },
    {
      id: 2,
      title: "Elden Ring",
      description: "A dark fantasy action RPG.",
      category: "RPG",
      price: this.getRandomPrice(),
      imageUrl:
        "https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/YMUoJUYNX0xWk6eTKuZLr5Iw.jpg",
    },
    {
      id: 3,
      title: "Cyberpunk 2077",
      description: "An open-world, action-adventure story.",
      category: "RPG",
      price: this.getRandomPrice(),
      imageUrl:
        "https://image.api.playstation.com/vulcan/ap/rnd/202311/2812/ae84720b553c4ce943e9c342621b60f198beda0dbf533e21.jpg",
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
        "https://cdn1.epicgames.com/spt-assets/edaff839f0734d16bc89d2ddb1dc9339/steel-magnolia-15owu.jpg",
    },
    {
      id: 6,
      title: "Super Mario Odyssey",
      description: "Join Mario on a massive, globe-trotting 3D adventure.",
      category: "Platformer",
      price: this.getRandomPrice(),
      imageUrl:
        "https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000001130/c42553b4fd0312c31e70ec7468c6c9bccd739f340152925b9600631f2d29f8b5",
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
