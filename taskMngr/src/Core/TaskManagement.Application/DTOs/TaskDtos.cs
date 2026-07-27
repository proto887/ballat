using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManagement.Domain.Entities;

namespace TaskManagement.Application.DTOs
{
    public record TaskDto(Guid Id, string Title, string Description, TaskItemStatus Status, DateTime DueDate, Guid UserId);
    public record CreateTaskDto(string Title, string Description, DateTime DueDate, Guid UserId);
    public record UpdateTaskDto(string Title, string Description, TaskItemStatus Status, DateTime DueDate);
}
