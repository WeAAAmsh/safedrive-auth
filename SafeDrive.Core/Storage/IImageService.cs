namespace SafeDrive.Core.Storage
{
    public interface IImageService
    {
        Task<string> SaveProfilePhotoAsync(Stream content, string fileName, long length);
        void DeleteProfilePhoto(string? photoUrl); 
    }
}
