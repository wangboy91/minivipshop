using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MiniVipShop.Application.Interfaces;
using MiniVipShop.Domain.Entities;

namespace MiniVipShop.API.Controllers;

public class TranslationsController : BaseApiController
{
    private readonly ITranslationService _translationService;

    public TranslationsController(ITranslationService translationService)
    {
        _translationService = translationService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Translation>>> GetTranslations()
    {
        return Ok(await _translationService.GetTranslationsAsync());
    }

    [HttpGet("{key}")]
    public async Task<ActionResult<Translation>> GetTranslation(string key)
    {
        var translation = await _translationService.GetTranslationAsync(key);
        if (translation == null) return NotFound();
        return Ok(translation);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<Translation>> CreateTranslation(Translation translation)
    {
        try
        {
            var createdTranslation = await _translationService.CreateTranslationAsync(translation);
            return CreatedAtAction(nameof(GetTranslation), new { key = createdTranslation.Key }, createdTranslation);
        }
        catch (System.Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPut("{key}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateTranslation(string key, Translation translation)
    {
        if (key != translation.Key) return BadRequest();
        await _translationService.UpdateTranslationAsync(key, translation);
        return NoContent();
    }
}
