using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using MiniVipShop.Application.Interfaces;
using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain;
using MiniVipShop.Domain.Repositories;

namespace MiniVipShop.Application.Services;

public class TranslationService : ITranslationService
{
    private readonly ITranslationRepository _translationRepository;
    private readonly IUnitOfWork _unitOfWork;

    public TranslationService(ITranslationRepository translationRepository, IUnitOfWork unitOfWork)
    {
        _translationRepository = translationRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<IEnumerable<Translation>> GetTranslationsAsync()
    {
        return await _translationRepository.GetAllAsync();
    }

    public async Task<Translation?> GetTranslationAsync(string key)
    {
        return await _translationRepository.GetByIdAsync(key);
    }

    public async Task<Translation> CreateTranslationAsync(Translation translation)
    {
        var exists = await _translationRepository.GetByIdAsync(translation.Key);
        if (exists != null) throw new Exception("Key already exists");

        await _translationRepository.AddAsync(translation);
        await _unitOfWork.CommitAsync();
        return translation;
    }

    public async Task UpdateTranslationAsync(string key, Translation translation)
    {
        _translationRepository.Update(translation);
        await _unitOfWork.CommitAsync();
    }
}
