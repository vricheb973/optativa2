package com.daw.web.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.daw.services.DireccionService;
import com.daw.services.dtos.DireccionDTO;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/direcciones")
@RequiredArgsConstructor
public class DireccionController {

	private final DireccionService direccionService;

	@GetMapping
	public ResponseEntity<List<DireccionDTO>> list() {
		return ResponseEntity.ok(this.direccionService.findAll());
	}

	@GetMapping("/{idDireccion}")
	public ResponseEntity<DireccionDTO> findById(@PathVariable long idDireccion) {
		return ResponseEntity.ok(this.direccionService.findById(idDireccion));
	}

	@PostMapping
	public ResponseEntity<DireccionDTO> create(@Valid @RequestBody DireccionDTO dto) {
		return ResponseEntity.status(HttpStatus.CREATED).body(this.direccionService.create(dto));
	}

	@DeleteMapping("/{idDireccion}")
	public ResponseEntity<DireccionDTO> delete(@PathVariable int idDireccion) {
		this.direccionService.deleteById(idDireccion);
		return ResponseEntity.ok().build();
	}
}
