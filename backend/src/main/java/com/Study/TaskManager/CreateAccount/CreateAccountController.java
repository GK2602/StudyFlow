package com.Study.TaskManager.CreateAccount;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/CreateAccount")
public class CreateAccountController {
	
	@Autowired
	CreateAccountService service;
	
	@PostMapping("/CreateUser")
	public ResponseEntity<?> CreateAccount(@RequestBody CreateAccountDTO payload){
		return service.CreateAccount(payload);
		
	}

}
