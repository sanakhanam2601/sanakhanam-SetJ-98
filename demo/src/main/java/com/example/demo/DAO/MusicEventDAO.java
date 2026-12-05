
package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Model.MusicEventEntity;
import com.example.demo.Repository.MusicEventRepository;

@Component
public class MusicEventDAO {

    private final MusicEventRepository repo;

    public MusicEventDAO(MusicEventRepository repo) {
        this.repo = repo;
    }


    // POST - Add Music Event

    public MusicEventEntity addEvent(MusicEventEntity event) {

        validateEvent(event);

        return repo.save(event);
    }


    // GET - Display All Events

    public List<MusicEventEntity> getAllEvents() {

        return repo.findAll();
    }


    // GET - Display Event By ID

    public MusicEventEntity getEventById(Long id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Music event not found with ID: " + id));
    }


    // DELETE - Delete Event

    public void deleteEvent(Long id) {

        MusicEventEntity event = getEventById(id);

        repo.delete(event);
    }


    // PUT - Update Event

    public MusicEventEntity updateEvent(
            Long id, MusicEventEntity newEvent) {

        MusicEventEntity oldEvent = getEventById(id);

        validateEvent(newEvent);

        oldEvent.setEventName(newEvent.getEventName());

        oldEvent.setArtistName(newEvent.getArtistName());

        oldEvent.setMusicGenre(newEvent.getMusicGenre());

        oldEvent.setVenue(newEvent.getVenue());

        oldEvent.setCity(newEvent.getCity());

        oldEvent.setEventDate(newEvent.getEventDate());

        oldEvent.setTicketPrice(newEvent.getTicketPrice());

        oldEvent.setEventStatus(newEvent.getEventStatus());

        return repo.save(oldEvent);
    }


    // GET - Filter By Music Genre

    public List<MusicEventEntity> getEventsByGenre(String genre) {

        return repo.findByMusicGenre(genre);
    }


    // GET - Filter By Event Status

    public List<MusicEventEntity> getEventsByStatus(String status) {

        return repo.findByEventStatus(status);
    }


    // GET - Filter By City

    public List<MusicEventEntity> getEventsByCity(String city) {

        return repo.findByCity(city);
    }


    // VALIDATION

    private void validateEvent(MusicEventEntity event) {

        if (event == null) {
            throw new IllegalArgumentException(
                    "Event details are required");
        }

        if (event.getEventName() == null ||
                event.getEventName().isBlank()) {

            throw new IllegalArgumentException(
                    "Event name is required");
        }

        if (event.getArtistName() == null ||
                event.getArtistName().isBlank()) {

            throw new IllegalArgumentException(
                    "Artist name is required");
        }

        if (event.getMusicGenre() == null ||
                event.getMusicGenre().isBlank()) {

            throw new IllegalArgumentException(
                    "Music genre is required");
        }

        if (event.getVenue() == null ||
                event.getVenue().isBlank()) {

            throw new IllegalArgumentException(
                    "Venue is required");
        }

        if (event.getCity() == null ||
                event.getCity().isBlank()) {

            throw new IllegalArgumentException(
                    "City is required");
        }

        if (event.getEventDate() == null) {

            throw new IllegalArgumentException(
                    "Event date is required");
        }

        if (event.getTicketPrice() == null ||
                event.getTicketPrice() < 0) {

            throw new IllegalArgumentException(
                    "Ticket price cannot be negative");
        }

        if (event.getEventStatus() == null ||
                event.getEventStatus().isBlank()) {

            throw new IllegalArgumentException(
                    "Event status is required");
        }
    }
}
