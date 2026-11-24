using Microsoft.EntityFrameworkCore;
using SafeDrive.Core.Entities;
using SafeDrive.Core.Repository;
using SafeDrive.Infra.Data;

namespace SafeDrive.Infra.Repository
{
    public class UserRepository(AppDbContext db) : IUserRepository
    {
        public async Task<User> CreateAccount(User user)
        {
            await db.Users.AddAsync(user);
            await db.SaveChangesAsync();

            return await db.Users
                .Include(u => u.Role)
                .FirstAsync(u => u.Id == user.Id);
        }

        public async Task<User?> GetByEmail(string email)
        {
            return await db.Users
                .AsNoTracking()
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.Email == email);
        }

        public async Task<bool> RoleExistsAsync(int roleId)
        {
            return await db.Roles.AnyAsync(r => r.Id == roleId);
        }

        //Update Password first time
        public async Task<User?> GetByIdAsync(int id)
        {
            return await db.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.Id == id);
        }

        public async Task UpdateAsync(User user)
        {
            db.Users.Update(user);
            await db.SaveChangesAsync();
        }
    }
}
