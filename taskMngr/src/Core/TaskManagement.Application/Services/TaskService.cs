using TaskManagement.Application.DTOs;
using TaskManagement.Application.Interfaces;
using TaskManagement.Domain.Entities;

namespace TaskManagement.Application.Services;

public class TaskService : ITaskService
{
    private readonly ITaskRepository _repository;

    public TaskService(ITaskRepository repository)
    {
        _repository = repository;
    }

    public async Task<TaskDto> CreateAsync(CreateTaskDto dto)
    {
        if (dto.DueDate < DateTime.UtcNow)
        {
            throw new ArgumentException("Due date must be in the future.");
        }

        var task = new TaskItem
        {
            Title = dto.Title,
            Description = dto.Description,
            DueDate = dto.DueDate,
            UserId = dto.UserId,
            Status = TaskItemStatus.Pending
        };

        var createdTask = await _repository.AddAsync(task);
        return new TaskDto(createdTask.Id, createdTask.Title, createdTask.Description, createdTask.Status, createdTask.DueDate, createdTask.UserId);
    }

    public async Task<IEnumerable<TaskDto>> GetAllByUserIdAsync(Guid userId)
    {
        var tasks = await _repository.GetByUserIdAsync(userId);
        return tasks.Select(t => new TaskDto(t.Id, t.Title, t.Description, t.Status, t.DueDate, t.UserId));
    }

    public async Task<TaskDto?> GetByIdAsync(Guid id, Guid userId)
    {
        var task = await _repository.GetByIdAsync(id, userId);
        return task == null ? null : new TaskDto(task.Id, task.Title, task.Description, task.Status, task.DueDate, task.UserId);
    }

    public async Task<bool> UpdateAsync(Guid id, Guid userId, UpdateTaskDto dto)
    {
        var task = await _repository.GetByIdAsync(id, userId);
        if (task == null) return false;

        task.Title = dto.Title;
        task.Description = dto.Description;
        task.Status = dto.Status;
        task.DueDate = dto.DueDate;

        await _repository.UpdateAsync(task);
        return true;
    }

    public async Task<bool> DeleteAsync(Guid id, Guid userId)
    {
        var task = await _repository.GetByIdAsync(id, userId);
        if (task == null) return false;

        await _repository.DeleteAsync(task);
        return true;
    }
}