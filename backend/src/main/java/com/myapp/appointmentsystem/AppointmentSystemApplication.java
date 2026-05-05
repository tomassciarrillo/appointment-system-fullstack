package com.myapp.appointmentsystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;

import com.myapp.appointmentsystem.model.Client;
import com.myapp.appointmentsystem.model.Appointment;
import com.myapp.appointmentsystem.repository.ClientRepository;
import com.myapp.appointmentsystem.repository.AppointmentRepository;



@SpringBootApplication
public class AppointmentSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(AppointmentSystemApplication.class, args);
	}
	
	
	@Bean
	CommandLineRunner runner(ClientRepository clientRepository,
	                         AppointmentRepository appointmentRepository) {
	    return args -> {

	        // cleitnes estatios para mi:
	        Client client = new Client("Juan Perez", "juan@email.com");
	        clientRepository.save(client);
	        
	        Client client2 = new Client("Maria Sosa", "maru@gmail.com");
	        clientRepository.save(client2);

	        // turno estatitco para mi:
	        Appointment appointment = new Appointment(
	                java.time.LocalDate.now(),
	                java.time.LocalTime.of(10, 0),
	                client
	        );
	        
	        Appointment appointment2 = new Appointment(
	                java.time.LocalDate.now(),
	                java.time.LocalTime.of(14, 0),
	                client2
	        );

	        appointmentRepository.save(appointment);

	        appointmentRepository.save(appointment2);
	        System.out.println("Client and Appointment saved.");
	    };
	}
	
	
	
	

}
