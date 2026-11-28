using FluentValidation;
using FluentValidation.Results;
using SafeDrive.Core.Storage;

namespace SafeDrive.Infra.Storage
{
    public class LocalImageService : IImageService
    {
        private readonly string _folder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "vehicles");
        private static readonly string[] Allowed = [".jpg", ".jpeg", ".png", ".webp"];

        public async Task<string> SaveVehicleImageAsync(Stream content, string fileName, long length)
        {
            if (length == 0 || length > 5 * 1024 * 1024)
                throw new ValidationException([new ValidationFailure("Photo", "Image must be between 1 byte and 5 MB.")]);

            var ext = Path.GetExtension(fileName).ToLowerInvariant();
            if (!Allowed.Contains(ext))
                throw new ValidationException([new ValidationFailure("Photo", "Only .jpg, .jpeg, .png, and .webp files are allowed.")]);

            Directory.CreateDirectory(_folder);
            var name = $"{Guid.NewGuid()}{ext}";

            await using var file = File.Create(Path.Combine(_folder, name));
            await content.CopyToAsync(file);

            return $"/uploads/vehicles/{name}";
        }

        public void DeleteImage(string? imageUrl)
        {
            if (string.IsNullOrWhiteSpace(imageUrl)) return;

            var path = Path.Combine(_folder, Path.GetFileName(imageUrl));
            if (File.Exists(path))
                File.Delete(path);
        }
    }
}