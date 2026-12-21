package com.daw.persistence.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "direccion")
@Getter
@Setter
@NoArgsConstructor
public class DireccionEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@NotBlank(message = "La calle no puede estar vacío")
	@Size(max = 100, message = "La calle no puede superar los 100 caracteres")
	@Column(nullable = false, length = 100)
	private String calle;
	
	@NotBlank(message = "La ciudad no puede estar vacío")
	@Size(max = 50, message = "La ciudad no puede superar los 50 caracteres")
	@Column(nullable = false, length = 50)
	private String ciudad;
	
	@Column(nullable = false)
	private Boolean activa;
	
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cliente_id", nullable = false)
	private ClienteEntity cliente;

}
