package ex.ifapme.stock.controller;

import ex.ifapme.stock.model.Categorie;
import ex.ifapme.stock.service.CategorieService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categorie")
@AllArgsConstructor
public class CategorieController {
    private final CategorieService service;

    @PostMapping("/new")
    public Categorie save(@RequestBody Categorie categorie){
        return service.save(categorie);
    }

    @GetMapping("/{id}")
    public Categorie get(@PathVariable("id") Long id) {
        return service.getById(id);
    }

    @GetMapping("/all")
    public List<Categorie> getAll(){
        return service.getAll();
    }

    @PutMapping("/delete/{id}")
    public void isDeleted(@PathVariable("id") Long id){
        service.isDeleted(id);
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable("id") Long id){
        service.delete(id);
    }


}
