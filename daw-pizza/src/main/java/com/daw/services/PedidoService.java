package com.daw.services;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;

import com.daw.persistence.entities.ClienteEntity;
import com.daw.persistence.entities.PedidoEntity;
import com.daw.persistence.repositories.ClienteRepository;
import com.daw.persistence.repositories.PedidoRepository;
import com.daw.persistence.repositories.PizzaPedidoRepository;
import com.daw.services.dtos.PedidoInputDTO;
import com.daw.services.dtos.PedidoOutputDTO;
import com.daw.services.dtos.PizzaPedidoInputDTO;
import com.daw.services.dtos.PizzaPedidoOutputDTO;
import com.daw.services.exceptions.ResourceNotFoundException;
import com.daw.services.mappers.PedidoMapper;
import com.daw.services.mappers.PizzaPedidoMapper;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Validated
@Transactional
public class PedidoService {
	
	private final PedidoRepository pedidoRepository;
	private final ClienteRepository clienteRepository;
	private final PizzaPedidoRepository pizzaPedidoRepository;
	private final PedidoMapper pedidoMapper;
	private final PizzaPedidoMapper pizzaPedidoMapper;
	
	//CRUDs de Pedido
	@Transactional(readOnly = true)
	public List<PedidoOutputDTO> findAll(){
		return this.pedidoMapper.toDtos(this.pedidoRepository.findAll());
	}
	
	@Transactional(readOnly = true)
	public PedidoOutputDTO findById(long idPedido) {
		if (!this.pedidoRepository.existsById(idPedido)) {
			throw new ResourceNotFoundException("Pedido no encontrado con ID: " + idPedido);
		}

		return this.pedidoMapper.toDto(this.pedidoRepository.findById(idPedido).get());
	}
	
	public PedidoOutputDTO create(@Valid PedidoInputDTO inputDto) {
		//En el inputDTO recibo el id cliente, método y notas		
		ClienteEntity cliente = this.clienteRepository.findById(inputDto.getClienteId())
				.orElseThrow(() -> new ResourceNotFoundException("No se puede crear el pedido. Cliente no encontrado con ID: " + inputDto.getClienteId()));

		PedidoEntity pedido = new PedidoEntity();
		pedido.setId(null);
		pedido.setFecha(LocalDateTime.now());
		pedido.setTotal(0.0);
		pedido.setMetodo(inputDto.getMetodo());
		pedido.setNotas(inputDto.getNotas());
		pedido.setCliente(cliente);
				
		return this.pedidoMapper.toDto(this.pedidoRepository.save(pedido));
	}

	public PedidoOutputDTO update(long idPedido, @Valid PedidoInputDTO inputDto) {
		PedidoEntity pedidoBD = this.pedidoRepository.findById(idPedido)
				.orElseThrow(() -> new ResourceNotFoundException("Pedido no encontrado con ID: " + idPedido));
		
		ClienteEntity cliente = this.clienteRepository.findById(inputDto.getClienteId())
				.orElseThrow(() -> new ResourceNotFoundException("No se puede crear el pedido. Cliente no encontrado con ID: " + inputDto.getClienteId()));
		
		
		pedidoBD.setMetodo(inputDto.getMetodo());
		pedidoBD.setNotas(inputDto.getNotas());
        pedidoBD.setCliente(cliente);

		return this.pedidoMapper.toDto(this.pedidoRepository.save(pedidoBD));
	}

	public void deleteById(long idPedido) {
		if (!this.pedidoRepository.existsById(idPedido)) {
			throw new ResourceNotFoundException("No se puede eliminar. Pedido no encontrado con ID: " + idPedido);
		}

		this.pedidoRepository.deleteById(idPedido);
	}
	
	//CRUDs de PizzaPedido
	@Transactional(readOnly = true)
	public List<PizzaPedidoOutputDTO> findPizzas(Long idPedido){
		return  this.pizzaPedidoMapper.toDtos(this.pizzaPedidoRepository.findByPedidoId(idPedido));
	}

	@Transactional(readOnly = true)
	public PizzaPedidoOutputDTO findPizzaById(Long idPedido, Long idPizzaPedido) {
		if(!this.pedidoRepository.existsById(idPedido)) {
			throw new ResourceNotFoundException("Pedido no encontrado con ID: " + idPedido);
		}
		if(!this.pizzaPedidoRepository.existsById(idPizzaPedido)) {
			throw new ResourceNotFoundException("Pizza del pedido no encontrada con ID: " + idPizzaPedido);
		}
		
		return this.pizzaPedidoMapper.toDto(this.pizzaPedidoRepository.findById(idPizzaPedido).get());
	}
	
	public PizzaPedidoOutputDTO addPizza(Long idPedido, PizzaPedidoInputDTO dto) {
		return null;
	}
	
	public PizzaPedidoOutputDTO modPizza(Long idPedido, Long idPizzaPedido, PizzaPedidoInputDTO dto) {
		return null;
	}
	
	public void deletePizza(long idPedido, long idPizzaPedido) {
		if (!this.pedidoRepository.existsById(idPedido)) {
			throw new ResourceNotFoundException("No se puede eliminar. Pedido no encontrado con ID: " + idPedido);
		}
		if(!this.pizzaPedidoRepository.existsById(idPizzaPedido)) {
			throw new ResourceNotFoundException("Pizza del pedido no encontrada con ID: " + idPizzaPedido);
		}

		this.pizzaPedidoRepository.deleteById(idPizzaPedido);
		
		//Recalcular total
	}
	
	
}
