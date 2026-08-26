package com.Study.TaskManager.AuthDetails;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthRepository extends JpaRepository<AuthEntity,Integer> {

    Optional<AuthEntity> findByUsernameAndPassword(String username,String password);

	Optional<AuthEntity> findByUsername(String username);


}
