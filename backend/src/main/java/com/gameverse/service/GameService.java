
package com.gameverse.service;

import com.gameverse.entity.Game;
import com.gameverse.repository.GameRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GameService {

    private final GameRepository gameRepository;

    public GameService(GameRepository gameRepository) {
        this.gameRepository = gameRepository;
    }

    // Get all games
    public List<Game> getAllGames() {
        return gameRepository.findAll();
    }

    // Get game by ID
    public Optional<Game> getGameById(Long id) {
        return gameRepository.findById(id);
    }

    // Add a new game
    public Game addGame(Game game) {
        return gameRepository.save(game);
    }

    // Update game
    public Game updateGame(Long id, Game updatedGame) {

        Game existingGame = gameRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Game not found"));

        existingGame.setTitle(updatedGame.getTitle());
        existingGame.setDescription(updatedGame.getDescription());
        existingGame.setPrice(updatedGame.getPrice());
        existingGame.setCategory(updatedGame.getCategory());
        existingGame.setPlatform(updatedGame.getPlatform());
        existingGame.setImage(updatedGame.getImage());
        existingGame.setStock(updatedGame.getStock());
        existingGame.setReleaseDate(updatedGame.getReleaseDate());

        return gameRepository.save(existingGame);
    }

    // Delete game
    public void deleteGame(Long id) {
        gameRepository.deleteById(id);
    }
}
