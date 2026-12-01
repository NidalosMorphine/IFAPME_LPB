package ex.ifapme.stock.controller;

import ex.ifapme.stock.model.Entretien;
import ex.ifapme.stock.service.EntretienService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/entretien")
@AllArgsConstructor
public class EntretienController {
    private final EntretienService service;

    @PostMapping("/new")
    public Entretien save(@RequestBody Entretien entretien){
        return service.save(entretien);
    }

    @GetMapping("/{id}")
    public Entretien get(@PathVariable("id") Long id) {
        return service.getById(id);
    }

    @GetMapping("/all")
    public List<Entretien> getAll(){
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
