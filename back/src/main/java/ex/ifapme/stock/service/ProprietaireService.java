package ex.ifapme.stock.service;

import ex.ifapme.stock.model.Proprietaire;
import ex.ifapme.stock.repository.ProprietaireRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class ProprietaireService {
    private final ProprietaireRepository repository;

    public Proprietaire save(Proprietaire proprietaire){
        return repository.save(proprietaire);
    }

    public Proprietaire getById(Long id){
        return repository.findById(id).orElse(null);
    }

    public List<Proprietaire> getAll(){
        return repository.findAll();
    }

    public void delete(Long id){
        repository.deleteById(id);
    }

    public void isDeleted(Long id){
        Proprietaire proprietaire = repository.findById(id).orElse(null);
        if(proprietaire.getDeleted() == false)
            proprietaire.setDeleted(true);
        else
            proprietaire.setDeleted(false);
        repository.save(proprietaire);
    }
}
