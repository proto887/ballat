using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManagement.Application.DTOs;

namespace TaskManagement.Application.Interfaces
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskDto>> GetAllByUserIdAsync(Guid userId);
        Task<TaskDto?> GetByIdAsync(Guid id, Guid userId);
        Task<TaskDto> CreateAsync(CreateTaskDto dto);
        Task<bool> UpdateAsync(Guid id, Guid userId, UpdateTaskDto dto);
        Task<bool> DeleteAsync(Guid id, Guid userId);
    }
}
