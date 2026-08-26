package com.Study.TaskManager.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/PingController")
public class PingController {

	@GetMapping("/ping")
	public String ping() {
		return  "Pong";
	}
}
//backend.spendingcalculator.xyz