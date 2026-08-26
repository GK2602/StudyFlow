package com.Study.TaskManager.CreateAccount;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.Study.TaskManager.AuthDetails.AuthEntity;
import com.Study.TaskManager.AuthDetails.AuthRepository;

@Service
public class CreateAccountServiceImpl implements CreateAccountService {

	@Autowired
	CreateAccountRepo repo;

	@Autowired
	AuthRepository AuthRepository;

	@Override
	public ResponseEntity<?> CreateAccount(CreateAccountDTO payload) {
		Map<String, Object> response = new HashMap();

		try {

			String userName = payload.getUsername();
			String password = payload.getPassword();
			String mobileNumber = payload.getMobileNumber();

			Optional<AuthEntity> userPresent = AuthRepository.findByUsername(userName);

			if (userPresent.isPresent()) {
				response.put("scode", "02");
				response.put("sdesc", "User Name Already Exists! Please Try Different Username ");
				return ResponseEntity.ok(response);
			}

			AuthEntity newUser = new AuthEntity();
			newUser.setUsername(userName);
			newUser.setPassword(password);
			newUser.setMobileNumber(mobileNumber);
			newUser.setActive(true);

			repo.save(newUser);

			response.put("scode", "01");
			response.put("sdesc", "Account created successfully.");

		} catch (Exception e) {
			response.put("scode", "02");
			response.put("sdesc", "Something Went Wrong. Please Try Again LAter.");
		}
		return ResponseEntity.ok(response);
	}

}
