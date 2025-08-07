using Microsoft.EntityFrameworkCore;
using TaskAPI.Data;
using TaskAPI.Models;
using TaskAPI.Services;
using Xunit;

namespace TaskAPI.Tests
{
    public class TaskServiceTests
    {
        [Fact]
        public async void CreateTaskAsync_ShouldCreateNewTask()
        {
            // Arrange
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: "CreateTaskTest")
                .Options;

            using var context = new ApplicationDbContext(options);
            var service = new TaskService(context);
            var taskTitle = "Test Task";

            // Act
            var result = await service.CreateTaskAsync(taskTitle);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(taskTitle, result.Title);
            Assert.False(result.IsCompleted);
            Assert.NotEqual(DateTime.MinValue, result.CreatedAt);
        }

        [Fact]
        public async void GetAllTasksAsync_ShouldReturnAllTasks()
        {
            // Arrange
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: "GetAllTasksTest")
                .Options;

            using var context = new ApplicationDbContext(options);
            context.Tasks.Add(new TaskItem { Title = "Task 1", IsCompleted = false });
            context.Tasks.Add(new TaskItem { Title = "Task 2", IsCompleted = true });
            await context.SaveChangesAsync();

            var service = new TaskService(context);

            // Act
            var result = await service.GetAllTasksAsync();

            // Assert
            Assert.NotNull(result);
            Assert.Equal(2, result.Count());
        }

        [Fact]
        public async void ToggleTaskCompletionAsync_ShouldToggleTaskStatus()
        {
            // Arrange
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: "ToggleTaskTest")
                .Options;

            using var context = new ApplicationDbContext(options);
            var task = new TaskItem { Title = "Test Task", IsCompleted = false };
            context.Tasks.Add(task);
            await context.SaveChangesAsync();

            var service = new TaskService(context);

            // Act
            var result = await service.ToggleTaskCompletionAsync(task.Id);

            // Assert
            Assert.NotNull(result);
            Assert.True(result.IsCompleted);
        }
    }
}