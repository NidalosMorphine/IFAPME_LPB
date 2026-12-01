package ex.ifapme.stock.controller;

import ex.ifapme.stock.model.Proprietaire;
import ex.ifapme.stock.service.ProprietaireService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/proprietaire")
@AllArgsConstructor
public class ProprietaireController {
    private final ProprietaireService service;

    @PostMapping("/new")
    public Proprietaire save(@RequestBody Proprietaire proprietaire){
        return service.save(proprietaire);
    }

    @GetMapping("/{id}")
    public Proprietaire get(@PathVariable("id") Long id) {
        return service.getById(id);
    }

    @GetMapping("/all")
    public List<Proprietaire> getAll(){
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
