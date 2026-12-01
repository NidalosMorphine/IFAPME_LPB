package ex.ifapme.stock.service;

import ex.ifapme.stock.model.Categorie;
import ex.ifapme.stock.repository.CategorieRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class CategorieService {
    private final CategorieRepository repository;

    public Categorie save(Categorie categorie){
        return repository.save(categorie);
    }

    public Categorie getById(Long id){
        return repository.findById(id).orElse(null);
    }

    public List<Categorie> getAll(){
        return repository.findAll();
    }

    public void delete(Long id){
        repository.deleteById(id);
    }

    public void isDeleted(Long id){
        Categorie categorie = repository.findById(id).orElse(null);
        if(categorie.getDeleted() == false)
            categorie.setDeleted(true);
        else
            categorie.setDeleted(false);
        repository.save(categorie);
    }
}
