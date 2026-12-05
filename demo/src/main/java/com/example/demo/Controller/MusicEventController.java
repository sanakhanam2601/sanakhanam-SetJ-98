
package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.MusicEventEntity;
import com.example.demo.Service.MusicEventService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/music-events")
public class MusicEventController {

    private final MusicEventService service;

    public MusicEventController(MusicEventService service) {
        this.service = service;
    }


    // POST - Add New Music Event

    @PostMapping
    public ResponseEntity<?> addEvent(
            @RequestBody MusicEventEntity event) {

        try {

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(service.addEvent(event));

        } catch (Exception e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }


    // GET - Display All Events

    @GetMapping
    public ResponseEntity<List<MusicEventEntity>> getAllEvents() {

        return ResponseEntity.ok(service.getAllEvents());
    }


    // GET - Display Event By ID

    @GetMapping("/{id}")
    public ResponseEntity<?> getEventById(
            @PathVariable Long id) {

        try {

            return ResponseEntity.ok(service.getEventById(id));

        } catch (Exception e) {

            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }


    // PUT - Update Event

    @PutMapping("/{id}")
    public ResponseEntity<?> updateEvent(
            @PathVariable Long id,
            @RequestBody MusicEventEntity event) {

        try {

            return ResponseEntity.ok(
                    service.updateEvent(id, event));

        } catch (Exception e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }


    // DELETE - Delete Event

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEvent(
            @PathVariable Long id) {

        try {

            service.deleteEvent(id);

            return ResponseEntity.ok(
                    "Music event deleted successfully");

        } catch (Exception e) {

            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }


    // GET - Filter By Genre

    @GetMapping("/genre/{genre}")
    public ResponseEntity<List<MusicEventEntity>> getEventsByGenre(
            @PathVariable String genre) {

        return ResponseEntity.ok(
                service.getEventsByGenre(genre));
    }


    // GET - Filter By Status

    @GetMapping("/status/{status}")
    public ResponseEntity<List<MusicEventEntity>> getEventsByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                service.getEventsByStatus(status));
    }


    // GET - Filter By City

    @GetMapping("/city/{city}")
    public ResponseEntity<List<MusicEventEntity>> getEventsByCity(
            @PathVariable String city) {

        return ResponseEntity.ok(
                service.getEventsByCity(city));
    }
}
