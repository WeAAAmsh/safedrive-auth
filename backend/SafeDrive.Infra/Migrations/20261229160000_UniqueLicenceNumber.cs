using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using SafeDrive.Infra.Data;

#nullable disable

namespace SafeDrive.Infra.Migrations
{
    [DbContext(typeof(AppDbContext))]
    [Migration("20261229160000_UniqueLicenceNumber")]
    public partial class UniqueLicenceNumber : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("UPDATE \"Users\" SET \"LicenceNumber\" = NULLIF(UPPER(TRIM(\"LicenceNumber\")), '');");

            migrationBuilder.CreateIndex(
                name: "IX_Users_LicenceNumber",
                table: "Users",
                column: "LicenceNumber",
                unique: true);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Users_LicenceNumber",
                table: "Users");
        }
    }
}
