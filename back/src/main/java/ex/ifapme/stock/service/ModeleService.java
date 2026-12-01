package ex.ifapme.stock.service;

import ex.ifapme.stock.model.Modele;
import ex.ifapme.stock.repository.ModeleRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class ModeleService {
    private final ModeleRepository repository;

    public Modele save(Modele modele){
        return repository.save(modele);
    }

    public Modele getById(Long id){
        return repository.findById(id).orElse(null);
    }

    public List<Modele> getAll(){
        return repository.findAll();
    }

    public void delete(Long id){
        repository.deleteById(id);
    }

    public void isDeleted(Long id){
        Modele modele = repository.findById(id).orElse(null);
        if(modele.getDeleted() == false)
            modele.setDeleted(true);
        else
            modele.setDeleted(false);
        repository.save(modele);
    }
}
