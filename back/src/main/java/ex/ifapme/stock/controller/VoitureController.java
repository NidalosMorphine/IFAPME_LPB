package ex.ifapme.stock.controller;

import ex.ifapme.stock.model.Voiture;
import ex.ifapme.stock.service.VoitureService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/voiture")
@AllArgsConstructor
public class VoitureController {
    private final VoitureService service;


    @PostMapping("/new")
    public Voiture save(@RequestBody Voiture voiture){
        return service.save(voiture);
    }

    @GetMapping("/{id}")
    public Voiture get(@PathVariable("id") Long id) {
        return service.getById(id);
    }

    @GetMapping("/all")
    public List<Voiture> getAll(){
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
