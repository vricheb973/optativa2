package com.daw.services;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;

import com.daw.persistence.entities.ClienteEntity;
import com.daw.persistence.entities.DireccionEntity;
import com.daw.persistence.repositories.ClienteRepository;
import com.daw.persistence.repositories.DireccionRepository;
import com.daw.services.dtos.DireccionDTO;
import com.daw.services.exceptions.ResourceNotFoundException;
import com.daw.services.mappers.DireccionMapper;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@Service
@Validated
@Transactional
@RequiredArgsConstructor
public class DireccionService {
	
	private final DireccionRepository direccionRepository;
	private final DireccionMapper direccionMapper;
	private final ClienteRepository clienteRepository;
	
	@Transactional(readOnly = true)
	public List<DireccionDTO> findAll(){
		return this.direccionMapper.toDtos(this.direccionRepository.findAll());
	}

	@Transactional(readOnly = true)
	public DireccionDTO findById(long idDireccion) {
		if (!this.direccionRepository.existsById(idDireccion)) {
			throw new ResourceNotFoundException("Dirección no encontrado con ID: " + idDireccion);
		}

		return this.direccionMapper.toDto(this.direccionRepository.findById(idDireccion).get());
	}
	
	public DireccionDTO create(@Valid DireccionDTO dto) {
		DireccionEntity entity = this.direccionMapper.toEntity(dto);
		
		ClienteEntity cliente = this.clienteRepository.findById(dto.getClienteId())
				.orElseThrow(() -> new ResourceNotFoundException("No se puede crear la dirección. Cliente no encontrado con ID: " + dto.getClienteId()));
		
		entity.setId(null);
		
		if(dto.getActiva() == null) {
			entity.setActiva(false);
		}
		else if(dto.getActiva()) {
			cliente.setDireccion(dto.getCalle() + ", " + dto.getCiudad());
		}
		entity.setCliente(cliente);

		return this.direccionMapper.toDto(this.direccionRepository.save(entity));
	}
	
	public void deleteById(long idDireccion) {
		if (!this.direccionRepository.existsById(idDireccion)) {
			throw new ResourceNotFoundException("No se puede eliminar. Dirección no encontrado con ID: " + idDireccion);
		}

		this.direccionRepository.deleteById(idDireccion);
	}
	

}
