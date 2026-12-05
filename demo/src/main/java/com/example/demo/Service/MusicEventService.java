
package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.MusicEventDAO;
import com.example.demo.Model.MusicEventEntity;

@Service
public class MusicEventService {

    private final MusicEventDAO dao;

    public MusicEventService(MusicEventDAO dao) {
        this.dao = dao;
    }


    // POST

    public MusicEventEntity addEvent(MusicEventEntity event) {

        return dao.addEvent(event);
    }


    // GET ALL

    public List<MusicEventEntity> getAllEvents() {

        return dao.getAllEvents();
    }


    // GET BY ID

    public MusicEventEntity getEventById(Long id) {

        return dao.getEventById(id);
    }


    // DELETE

    public void deleteEvent(Long id) {

        dao.deleteEvent(id);
    }


    // PUT

    public MusicEventEntity updateEvent(
            Long id, MusicEventEntity event) {

        return dao.updateEvent(id, event);
    }


    // FILTER BY GENRE

    public List<MusicEventEntity> getEventsByGenre(String genre) {

        return dao.getEventsByGenre(genre);
    }


    // FILTER BY STATUS

    public List<MusicEventEntity> getEventsByStatus(String status) {

        return dao.getEventsByStatus(status);
    }


    // FILTER BY CITY

    public List<MusicEventEntity> getEventsByCity(String city) {

        return dao.getEventsByCity(city);
    }
}
