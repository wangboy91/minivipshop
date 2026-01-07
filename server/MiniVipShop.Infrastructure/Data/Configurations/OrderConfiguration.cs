using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MiniVipShop.Domain.Entities;

namespace MiniVipShop.Infrastructure.Data.Configurations;

public class OrderConfiguration : IEntityTypeConfiguration<Order>
{
    public void Configure(EntityTypeBuilder<Order> builder)
    {
        builder.HasKey(x => x.Id);
        builder.Property(x => x.OrderNo).IsRequired().HasMaxLength(50);
        builder.HasIndex(x => x.OrderNo).IsUnique();
        builder.Property(x => x.TotalAmount).HasColumnType("decimal(18,2)");
        
        builder.HasOne(x => x.User)
               .WithMany()
               .HasForeignKey(x => x.UserId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}
