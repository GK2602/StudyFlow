package com.Study.TaskManager.Tasks;

import java.time.LocalDateTime;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tasks")
public class TasksEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;
 
	@Column(name = "user_id", nullable = false)
	private Integer userId;

	@Column(name = "title", nullable = false, length = 100)
	private String taskTitle;

	@Column(name = "description", length = 200)
	private String taskDescription;

	@Column(name = "preparation_days")
	private Integer preparationDays;

	@Column(name = "target_date")
	private Date targetDate;

	@Column(name = "priority", length = 20)
	private String priority;

	@Column(name = "status", length = 20)
	private String status;

	@Column(name = "created_at")
	private LocalDateTime created_at;

	@Column(name = "updated_at")
	private LocalDateTime updated_at;

	public TasksEntity() {
	}

	public TasksEntity(Integer id, Integer userId, String taskTitle, String taskDescription, Integer preparationDays,
			Date targetDate, String priority, String status, LocalDateTime created_at, LocalDateTime updated_at) {
		super();
		this.id = id;
		this.userId = userId;
		this.taskTitle = taskTitle;
		this.taskDescription = taskDescription;
		this.preparationDays = preparationDays;
		this.targetDate = targetDate;
		this.priority = priority;
		this.status = status;
		this.created_at = created_at;
		this.updated_at = updated_at;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public Integer getUserId() {
		return userId;
	}

	public void setUserId(Integer userId) {
		this.userId = userId;
	}

	public String getTaskTitle() {
		return taskTitle;
	}

	public void setTaskTitle(String taskTitle) {
		this.taskTitle = taskTitle;
	}

	public String getTaskDescription() {
		return taskDescription;
	}

	public void setTaskDescription(String taskDescription) {
		this.taskDescription = taskDescription;
	}

	public Integer getPreparationDays() {
		return preparationDays;
	}

	public void setPreparationDays(Integer preparationDays) {
		this.preparationDays = preparationDays;
	}

	public Date getTargetDate() {
		return targetDate;
	}

	public void setTargetDate(Date targetDate) {
		this.targetDate = targetDate;
	}

	public String getPriority() {
		return priority;
	}

	public void setPriority(String priority) {
		this.priority = priority;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public LocalDateTime getCreated_at() {
		return created_at;
	}

	public void setCreated_at(LocalDateTime created_at) {
		this.created_at = created_at;
	}

	public LocalDateTime getUpdated_at() {
		return updated_at;
	}

	public void setUpdated_at(LocalDateTime updated_at) {
		this.updated_at = updated_at;
	}

}
