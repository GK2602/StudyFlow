package com.Study.TaskManager.Tasks;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/Tasks")
public class TasksController {
	
	@Autowired
	TasksService service;

}
