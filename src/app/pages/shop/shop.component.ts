import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { GameService } from "../../services/game.service";
import { Game } from "../../models/game.model";
import { Observable } from "rxjs";

@Component({
  selector: "app-shop",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./shop.component.html",
  styles: [
    `
      .game-card {
        transition: transform 0.2s;
      }
      .game-card:hover {
        transform: translateY(-5px);
      }
    `,
  ],
})
export class ShopComponent implements OnInit {
  games$!: Observable<Game[]>;

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    this.games$ = this.gameService.getGames();
  }
}
