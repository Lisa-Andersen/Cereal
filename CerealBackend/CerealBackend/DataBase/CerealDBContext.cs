using CerealBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace CerealBackend.DataBase;

public class CerealDBContext(DbContextOptions<CerealDBContext> options)
    : DbContext(options)
{
    public DbSet<CerealProductModel> Cereals => Set<CerealProductModel>();
    public DbSet<ManifacturerModel> Manufacturers => Set<ManifacturerModel>();
}