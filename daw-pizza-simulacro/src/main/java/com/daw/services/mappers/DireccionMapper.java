package com.daw.services.mappers;

import java.util.List;

import org.springframework.stereotype.Component;

import com.daw.persistence.entities.DireccionEntity;
import com.daw.services.dtos.DireccionDTO;

@Component
public class DireccionMapper {

	public DireccionDTO toDto(DireccionEntity direccionEntity) {
		if(direccionEntity == null) {
			return null;
		}
		
		DireccionDTO dto = new DireccionDTO();
		dto.setId(direccionEntity.getId());
		dto.setCalle(direccionEntity.getCalle());
		dto.setCiudad(direccionEntity.getCiudad());
		dto.setActiva(direccionEntity.getActiva());
		dto.setClienteId(direccionEntity.getCliente().getId());

		return dto;
	}
	
	public DireccionEntity toEntity(DireccionDTO dto) {
		if(dto == null) {
			return null;
		}
		
		DireccionEntity direccionEntity = new DireccionEntity();
		direccionEntity.setId(dto.getId());
		direccionEntity.setCalle(dto.getCalle());
		direccionEntity.setCiudad(dto.getCiudad());
		direccionEntity.setActiva(dto.getActiva());

		return direccionEntity;
	}
	
	public List<DireccionDTO> toDtos(List<DireccionEntity> entities) {
		return entities.stream()
				.map(c -> this.toDto(c))
				.toList();
	}
	
	public List<DireccionEntity> toEntities(List<DireccionDTO> dtos) {
		return dtos.stream()
				.map(c -> this.toEntity(c))
				.toList();
	}
	
}
