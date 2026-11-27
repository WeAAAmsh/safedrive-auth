using SafeDrive.Core.Exceptions;
using SafeDrive.Core.Storage;

namespace SafeDrive.Infra.Storage
{
    public class LocalImageService: IImageService
    {
        private readonly string _folder = Path.Combine(Directory.GetCurrentDirectory(),"wwwroot","images","profiles");
        private static readonly string[] AllowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];
        public async Task<string> SaveProfilePhotoAsync(Stream content, string fileName, long length)
        {
            // 1.Validate image size
            if (length == 0 || length > 2 * 1024 * 1024)
                throw new InvalidFileException("Image must be less than 2 MB.");

            // 2.Validate file ext
            var ext = Path.GetExtension(fileName).ToLower();

            if (!AllowedExtensions.Contains(ext))
                throw new InvalidFileException("Only jpg, jpeg, png and webp are allowed.");

            // 3.Create dir if not exist
            Directory.CreateDirectory(_folder);

            // 4.Generate a unique file name
            var name = $"{Guid.NewGuid()}{ext}";

            // 5.save img
            await using var file = File.Create(Path.Combine(_folder, name));
            await content.CopyToAsync(file);

            // 6.Return relative URL
            return "/images/profiles/" + name;
        }


        public void DeleteProfilePhoto(string? photoUrl)
        {
            if (string.IsNullOrEmpty(photoUrl))
                return;

            var path = Path.Combine(_folder, Path.GetFileName(photoUrl));

            if (File.Exists(path))
                File.Delete(path);
        }
    }
}
