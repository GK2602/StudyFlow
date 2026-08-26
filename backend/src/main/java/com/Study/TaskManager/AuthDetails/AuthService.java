package com.Study.TaskManager.AuthDetails;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public interface AuthService {

	ResponseEntity<?> checkUser(AuthDTO userData);

}
