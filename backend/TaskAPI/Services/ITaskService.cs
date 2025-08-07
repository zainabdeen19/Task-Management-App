using TaskAPI.Models;

namespace TaskAPI.Services
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskItem>> GetAllTasksAsync();
        Task<TaskItem?> GetTaskByIdAsync(int id);
        Task<TaskItem> CreateTaskAsync(string title);
        Task<TaskItem?> ToggleTaskCompletionAsync(int id);
        Task<bool> DeleteTaskAsync(int id);
    }
}