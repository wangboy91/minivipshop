using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MiniVipShop.Application.Interfaces;
using MiniVipShop.Domain.Entities;

namespace MiniVipShop.API.Controllers;

public class ContentsController : BaseApiController
{
    private readonly IContentService _contentService;

    public ContentsController(IContentService contentService)
    {
        _contentService = contentService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Content>>> GetContents()
    {
        return Ok(await _contentService.GetContentsAsync());
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Content>> GetContent(int id)
    {
        var content = await _contentService.GetContentAsync(id);
        if (content == null) return NotFound();
        return Ok(content);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<Content>> CreateContent(Content content)
    {
        var createdContent = await _contentService.CreateContentAsync(content);
        return CreatedAtAction(nameof(GetContent), new { id = createdContent.Id }, createdContent);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateContent(int id, Content content)
    {
        if (id != content.Id) return BadRequest();
        await _contentService.UpdateContentAsync(id, content);
        return NoContent();
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteContent(int id)
    {
        await _contentService.DeleteContentAsync(id);
        return NoContent();
    }
}
