using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SafeDrive.Core.DTOs;
using SafeDrive.Core.Service;
using SafeDrive.Infra.Service;

namespace SafeDrive.Api.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize(Roles = "Admin,SafetyManager")]
public class ReportsController(IScorecardService scorecardService) : ControllerBase
{
    [HttpGet("scorecards")]
    public async Task<ActionResult<List<DriverScorecardRowDto>>> GetScorecards(
        [FromQuery] DateTime from,
        [FromQuery] DateTime to,
        [FromQuery] int? driverId)
    {
        if (to < from)
            return BadRequest("'to' must be on or after 'from'.");

        return Ok(await scorecardService.GetScorecardsAsync(from, to, driverId));
    }

    [HttpGet("scorecards/excel")]
    public async Task<IActionResult> ExportExcel(
        [FromQuery] DateTime from,
        [FromQuery] DateTime to,
        [FromQuery] int? driverId)
    {
        if (to < from)
            return BadRequest("'to' must be on or after 'from'.");

        var bytes = await scorecardService.ExportExcelAsync(from, to, driverId);

        return File(
            bytes,
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            $"driver-scorecards_{from:yyyyMMdd}_{to:yyyyMMdd}.xlsx");
    }
    [HttpGet("scorecards/pdf")]
    public async Task<IActionResult> ExportPdf(
    [FromQuery] DateTime from,
    [FromQuery] DateTime to,
    [FromQuery] int? driverId)
    {
        if (to < from)
            return BadRequest("'to' must be on or after 'from'.");

        var bytes = await scorecardService.ExportPdfAsync(from, to, driverId);

        return File(
            bytes,
            "application/pdf",
            $"driver-scorecards_{from:yyyyMMdd}_{to:yyyyMMdd}.pdf");
    }
}