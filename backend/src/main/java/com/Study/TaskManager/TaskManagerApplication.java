package com.Study.TaskManager;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class TaskManagerApplication {

	public static void main(String[] args) {
		SpringApplication.run(TaskManagerApplication.class, args);
	}
	
	
	@Bean
	public CommandLineRunner welcomeMessage() {
		return args ->System.out.println("Welcome back! Lets start the Work.");
		
	}
 
	
}
