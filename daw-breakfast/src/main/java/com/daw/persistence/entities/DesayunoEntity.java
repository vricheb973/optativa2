package com.daw.persistence.entities;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "desayuno")
@Getter
@Setter
public class DesayunoEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@NotBlank(message = "El nombre del desayuno no puede estar vacío")
	@Size(max = 30, message = "El nombre no puede superar los 30 caracteres")
	@Column(nullable = false, length = 30)
	private String nombre;
	
	@NotNull(message = "El precio es obligatorio")
	@DecimalMin(value = "0.01", inclusive = true, message = "El precio debe ser superior a 0")
	@Column(nullable = false, columnDefinition = "DECIMAL(5,2)")
	private Double precio;
	
	@Size(max = 255, message = "La URL de la imagen no puede superar los 255 caracteres")
	@Column(length = 255)
	private String imagen;
	
	@Column(nullable = false, columnDefinition = "DECIMAL(3,2)")
	private Double puntuacion;
	
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "establecimiento_id")
	private EstablecimientoEntity establecimiento;
	
	@OneToMany(mappedBy = "desayuno", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<ReviewEntity> reviews;

	public DesayunoEntity() {
		super();
		this.puntuacion = 0.0;
		this.reviews = new ArrayList<ReviewEntity>();
	}
	
	public void addReview(ReviewEntity review) {
		this.reviews.add(review);
		review.setDesayuno(this);
	}

	public void removeReview(ReviewEntity review) {
		this.reviews.remove(review);
		review.setDesayuno(null);
	}

}
