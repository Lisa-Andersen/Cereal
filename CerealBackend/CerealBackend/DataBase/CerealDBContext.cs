using Microsoft.EntityFrameworkCore;

namespace CerealBackend.DataBase;

public class CerealDBContext(DbContextOptions<CerealDBContext> options)
    : DbContext(options)
{
}
