package com.daw.persistence.entities;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "establecimiento")
@Getter
@Setter
public class EstablecimientoEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@NotBlank(message = "El nombre del establecimiento no puede estar vacío")
	@Size(max = 30, message = "El nombre no puede superar los 30 caracteres")
	@Column(nullable = false, length = 30)
	private String nombre;
	
	@Size(max = 150, message = "La descripción no puede superar los 150 caracteres")
	@Column(length = 150)
	private String descripcion;
	
	@NotBlank(message = "La ubicación no puede estar vacía")
	@Size(max = 255, message = "La ubicación no puede superar los 255 caracteres")
	@Column(nullable = false, length = 255)
	private String ubicacion;
	
	@Column(nullable = false, columnDefinition = "DECIMAL(3,2)")
	private Double puntuacion;
	
	@OneToMany(mappedBy = "establecimiento", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<DesayunoEntity> desayunos;
	
	public EstablecimientoEntity() {
		super();
		this.puntuacion = 0.0;
		this.desayunos = new ArrayList<DesayunoEntity>();
	}
	
	public void addDesayuno(DesayunoEntity desayuno) {
		this.desayunos.add(desayuno);
		desayuno.setEstablecimiento(this);
	}

	public void removeDesayuno(DesayunoEntity desayuno) {
		this.desayunos.remove(desayuno);
		desayuno.setEstablecimiento(null);
	}

}
