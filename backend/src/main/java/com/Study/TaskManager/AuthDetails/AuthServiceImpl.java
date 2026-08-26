package com.Study.TaskManager.AuthDetails;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

	@Autowired
	AuthRepository repo;

	@Override
	public ResponseEntity<?> checkUser(AuthDTO userData) {
//		System.out.println("current_user---->" + userData.getUsername());
//		System.out.println("current_user---->" + userData.getPassword());
		Map<String, Object> response = new HashMap();
		try {

			Optional<AuthEntity> current_user = repo.findByUsernameAndPassword(userData.getUsername(),
					userData.getPassword());
			
			


			if (current_user.isPresent()) {
				if (current_user.get().isActive()) {
					response.put("scode", "01");
					response.put("details", current_user);
				} else {
					response.put("scode", "02");
					response.put("details", "User Not Active");
				}
			} else {
				Optional<AuthEntity> userPresent = repo.findByUsername(userData.getUsername());
				
				if(userPresent.isPresent()) {
					response.put("scode", "02");
					response.put("details", "Incorrect Password");
				}else {
					response.put("scode", "02");
					response.put("details", "User Not Registered! Please Create Account.");
				}
				
				
			}
		} catch (Exception e) {
			response.put("scode", "02");
			response.put("sdesc", "Something Went Wrong. Please Try Again LAter.");
		}

		return ResponseEntity.ok(response);
	}

}
