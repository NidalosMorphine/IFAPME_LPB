package ex.ifapme.stock.controller;

import ex.ifapme.stock.model.Modele;
import ex.ifapme.stock.service.ModeleService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/modele")
@AllArgsConstructor
public class ModeleController {
    private final ModeleService service;

    @PostMapping("/new")
    public Modele save(@RequestBody Modele modele){
        return service.save(modele);
    }

    @GetMapping("/{id}")
    public Modele get(@PathVariable("id") Long id) {
        return service.getById(id);
    }

    @GetMapping("/all")
    public List<Modele> getAll(){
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
