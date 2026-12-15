package com.daw.persistence.entities;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "review")
@Getter
@Setter
@NoArgsConstructor
public class ReviewEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@Column(nullable = false)
	private LocalDateTime fecha;
	
	@NotNull(message = "El precio es obligatorio")
	@DecimalMin(value = "0.01", inclusive = true, message = "El precio debe ser superior a 0")
	@Column(nullable = false, columnDefinition = "DECIMAL(5,2)")
	private Double precio;
	
	@Size(max = 255, message = "La URL de la imagen no puede superar los 255 caracteres")
	@Column(length = 255)
	private String imagen;
	
	@NotNull(message = "La puntuación es obligatoria")
	@Min(value = 0, message = "La puntuación mínima es 0")
	@Max(value = 5, message = "La puntuación máxima es 5")
	@Column(nullable = false)
	private Integer puntuacion;
	
	@Column(columnDefinition = "TEXT")
	private String comentarios;
	
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "usuario_id", nullable = false)
	private UsuarioEntity usuario;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "desayuno_id", nullable = false)
	private DesayunoEntity desayuno;

}
