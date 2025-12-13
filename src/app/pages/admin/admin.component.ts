import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { GameService } from "../../services/game.service";
import { Game } from "../../models/game.model";
import { Observable } from "rxjs";

@Component({
  selector: "app-admin",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./admin.component.html",
})
export class AdminComponent implements OnInit {
  games$!: Observable<Game[]>;
  showAddForm = false;
  newGame: Partial<Game> = {
    title: "",
    category: "",
    description: "",
    price: 0,
    imageUrl: "",
  };

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    this.games$ = this.gameService.getGames();
  }

  onSubmit(): void {
    if (this.newGame.title && this.newGame.category) {
      this.gameService.addGame(this.newGame as Game);
      this.showAddForm = false;
      this.resetForm();
    }
  }

  deleteGame(id: number): void {
    if (confirm("Are you sure you want to delete this game?")) {
      this.gameService.deleteGame(id);
    }
  }

  resetForm(): void {
    this.newGame = {
      title: "",
      category: "",
      description: "",
      price: 0,
      imageUrl: "",
    };
  }
}
