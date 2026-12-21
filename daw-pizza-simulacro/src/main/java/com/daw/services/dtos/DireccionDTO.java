package com.daw.services.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class DireccionDTO {
	
	private Long id;
	
	@NotBlank(message = "La calle no puede estar vacío")
	@Size(max = 100, message = "La calle no puede superar los 100 caracteres")
	private String calle;
	
	@NotBlank(message = "La ciudad no puede estar vacío")
	@Size(max = 50, message = "La ciudad no puede superar los 50 caracteres")
	private String ciudad;
	
	private Boolean activa;
	
	private Long clienteId;

}
