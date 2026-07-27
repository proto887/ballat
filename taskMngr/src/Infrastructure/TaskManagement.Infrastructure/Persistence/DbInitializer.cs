using TaskManagement.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace TaskManagement.Infrastructure.Persistence;

public static class DbInitializer
{
    public static void Seed(AppDbContext context)
    {
        context.Database.EnsureCreated();

        if (context.Users.Any()) return; // DB ya inicializada

        var demoUser = new User
        {
            Id = Guid.Parse("11111111-1111-1111-1111-111111111111"),
            Username = "DemoUser",
            Email = "demo@user.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Password123!")
        };

        context.Users.Add(demoUser);

        context.Tasks.AddRange(
            new TaskItem
            {
                Title = "Preparar presentación de entrevista",
                Description = "Explicar arquitectura limpia, TDD y GenAI",
                DueDate = DateTime.UtcNow.AddDays(1),
                Status = TaskItemStatus.InProgress,
                UserId = demoUser.Id
            },
            new TaskItem
            {
                Title = "Revisar Frontend React",
                Description = "Asegurar integración fluida con endpoints JWT",
                DueDate = DateTime.UtcNow.AddDays(3),
                Status = TaskItemStatus.Pending,
                UserId = demoUser.Id
            }
        );

        context.SaveChangesAsync().GetAwaiter().GetResult();
    }
}