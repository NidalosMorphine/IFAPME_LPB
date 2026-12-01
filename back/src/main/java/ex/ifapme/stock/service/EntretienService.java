package ex.ifapme.stock.service;

import ex.ifapme.stock.model.Entretien;
import ex.ifapme.stock.repository.EntretienRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class EntretienService {
    private final EntretienRepository repository;

    public Entretien save(Entretien entretien){
        return repository.save(entretien);
    }

    public Entretien getById(Long id){
        return repository.findById(id).orElse(null);
    }

    public List<Entretien> getAll(){
        return repository.findAll();
    }

    public void delete(Long id){
        repository.deleteById(id);
    }

    public void isDeleted(Long id){
        Entretien entretien = repository.findById(id).orElse(null);
        if(entretien.getDeleted() == false)
            entretien.setDeleted(true);
        else
            entretien.setDeleted(false);
        repository.save(entretien);
    }
}
