package ex.ifapme.stock.service;

import ex.ifapme.stock.model.Voiture;
import ex.ifapme.stock.repository.VoitureRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class VoitureService {
    private final VoitureRepository repository;

    public Voiture save(Voiture voiture){
        return repository.save(voiture);
    }

    public Voiture getById(Long id){
        return repository.findById(id).orElse(null);
    }

    public List<Voiture> getAll(){
        return repository.findAll();
    }

    public void delete(Long id){
        repository.deleteById(id);
    }

    public void isDeleted(Long id){
        Voiture voiture = repository.findById(id).orElse(null);
        if(voiture.getDeleted() == false)
            voiture.setDeleted(true);
        else
            voiture.setDeleted(false);
        repository.save(voiture);
    }
}
