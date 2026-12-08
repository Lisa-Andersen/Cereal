using Microsoft.EntityFrameworkCore;

namespace CerialBackend.DataBase;

public class CerialDBContext(DbContextOptions<CerialDBContext> options)
    : DbContext(options)
{
}
