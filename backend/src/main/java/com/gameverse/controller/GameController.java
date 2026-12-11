
package com.gameverse.controller;

import com.gameverse.entity.Game;
import com.gameverse.service.GameService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/games")
public class GameController {

    private final GameService gameService;

    public GameController(GameService gameService) {
        this.gameService = gameService;
    }

    // Get all games
    @GetMapping
    public List<Game> getAllGames() {
        return gameService.getAllGames();
    }

    // Get game by ID
    @GetMapping("/{id}")
    public ResponseEntity<Game> getGameById(@PathVariable Long id) {
        return gameService.getGameById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Add new game
    @PostMapping
    public Game addGame(@RequestBody Game game) {
        return gameService.addGame(game);
    }

    // Update game
    @PutMapping("/{id}")
    public Game updateGame(
            @PathVariable Long id,
            @RequestBody Game game) {
        return gameService.updateGame(id, game);
    }

    // Delete game
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGame(@PathVariable Long id) {
        gameService.deleteGame(id);
        return ResponseEntity.noContent().build();
    }
}
