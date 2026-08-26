package com.Study.TaskManager.CreateAccount;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public interface CreateAccountService {

	ResponseEntity<?> CreateAccount(CreateAccountDTO payload);

}
