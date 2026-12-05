
package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.Model.MusicEventEntity;

@Repository
public interface MusicEventRepository
        extends JpaRepository<MusicEventEntity, Long> {

    List<MusicEventEntity> findByMusicGenre(String musicGenre);

    List<MusicEventEntity> findByEventStatus(String eventStatus);

    List<MusicEventEntity> findByCity(String city);
}
