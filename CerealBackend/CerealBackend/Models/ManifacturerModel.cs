using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CerealBackend.Models;

[Table("manufacturers")]
public class ManifacturerModel
{
    [Key, Column("id")]
    public short Id { get; set; }

    [Required, Column("mfr")]
    public required string CompanyCode { get; set; }

    [Required, Column("name")]
    public required string CompanyName { get; set; }
}