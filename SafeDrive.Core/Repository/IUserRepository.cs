using SafeDrive.Core.Entities;

namespace SafeDrive.Core.Repository
{
    public interface IUserRepository
    {
        Task<User> CreateAccount(User user);

        //User? == null this => when email notFound 
        Task<User?> GetByEmail(string email);
        Task<bool> RoleExistsAsync(int roleId);

        //Update password after first login
        Task<User?> GetByIdAsync(int id);
        Task UpdateAsync(User user);

    }
}
