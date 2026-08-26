package com.Study.TaskManager.CreateAccount;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Study.TaskManager.AuthDetails.AuthEntity;

@Repository
public interface CreateAccountRepo extends JpaRepository<AuthEntity, Integer>{

	

}
