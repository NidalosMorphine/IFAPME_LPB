package ex.ifapme.stock.service;

import ex.ifapme.stock.model.Marque;
import ex.ifapme.stock.repository.MarqueRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class MarqueService {
    private final MarqueRepository repository;

    public Marque save(Marque marque){
        return repository.save(marque);
    }

    public Marque getById(Long id){
        return repository.findById(id).orElse(null);
    }

    public List<Marque> getAll(){
        return repository.findAll();
    }

    public void delete(Long id){
        repository.deleteById(id);
    }

    public void isDeleted(Long id){
        Marque marque = repository.findById(id).orElse(null);
        if(marque.getDeleted() == false)
            marque.setDeleted(true);
        else
            marque.setDeleted(false);
        repository.save(marque);
    }
}
