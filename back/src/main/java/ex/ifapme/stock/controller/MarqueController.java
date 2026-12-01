package ex.ifapme.stock.controller;

import ex.ifapme.stock.model.Marque;
import ex.ifapme.stock.service.MarqueService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/marque")
@AllArgsConstructor
public class MarqueController {
    private final MarqueService service;

    @PostMapping("/new")
    public Marque save(@RequestBody Marque marque){
        return service.save(marque);
    }

    @GetMapping("/{id}")
    public Marque get(@PathVariable("id") Long id) {
        return service.getById(id);
    }

    @GetMapping("/all")
    public List<Marque> getAll(){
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
