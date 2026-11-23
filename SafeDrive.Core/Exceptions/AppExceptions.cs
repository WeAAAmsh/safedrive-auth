namespace SafeDrive.Core.Exceptions
{
    public class AppExceptions
    {
        public class ConflictException(string message) : Exception(message);
    }
}
