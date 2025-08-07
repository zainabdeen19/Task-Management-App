using Microsoft.EntityFrameworkCore;
using TaskAPI.Models;

namespace TaskAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        public DbSet<TaskItem> Tasks { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<TaskItem>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Title).IsRequired().HasMaxLength(255);
                // For InMemory provider, we can't use HasDefaultValueSql, so we'll rely on the model initialization
                // The default values are already set in the TaskItem model
            });

            // Seed some initial data
            modelBuilder.Entity<TaskItem>().HasData(
                new TaskItem { Id = 1, Title = "Create task management app", IsCompleted = false, CreatedAt = DateTime.UtcNow },
                new TaskItem { Id = 2, Title = "Implement backend API", IsCompleted = true, CreatedAt = DateTime.UtcNow },
                new TaskItem { Id = 3, Title = "Implement frontend UI", IsCompleted = false, CreatedAt = DateTime.UtcNow }
            );

            base.OnModelCreating(modelBuilder);
        }
    }
}