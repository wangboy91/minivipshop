using System.Collections.Generic;
using System.Threading.Tasks;
using MiniVipShop.Application.Interfaces;
using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain;
using MiniVipShop.Domain.Repositories;

namespace MiniVipShop.Application.Services;

public class ContentService : IContentService
{
    private readonly IContentRepository _contentRepository;
    private readonly IUnitOfWork _unitOfWork;

    public ContentService(IContentRepository contentRepository, IUnitOfWork unitOfWork)
    {
        _contentRepository = contentRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<IEnumerable<Content>> GetContentsAsync()
    {
        return await _contentRepository.GetAllAsync();
    }

    public async Task<Content?> GetContentAsync(int id)
    {
        return await _contentRepository.GetByIdAsync(id);
    }

    public async Task<Content> CreateContentAsync(Content content)
    {
        await _contentRepository.AddAsync(content);
        await _unitOfWork.CommitAsync();
        return content;
    }

    public async Task UpdateContentAsync(int id, Content content)
    {
        _contentRepository.Update(content);
        await _unitOfWork.CommitAsync();
    }

    public async Task DeleteContentAsync(int id)
    {
        var content = await _contentRepository.GetByIdAsync(id);
        if (content != null)
        {
            _contentRepository.Remove(content);
            await _unitOfWork.CommitAsync();
        }
    }
}
