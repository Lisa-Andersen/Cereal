using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CerealBackend.Models;

[Table("cereals")]
public class CerealProductModel
{
    [Key, Column("id")]
    public long Id { get; set; }

    [Required, Column("name")]
    public required string Name { get; set; }

    [Column("manufacturer_id")]
    public short ManufacturerId { get; set; }

    [Column("hot")]
    public bool Hot { get; set; }

    [Column("calories")]
    public int Calories { get; set; }

    [Column("protein")]
    public int Protein { get; set; }

    [Column("fat")]
    public int Fat { get; set; }

    [Column("sodium")]
    public int Sodium { get; set; }

    [Column("fiber", TypeName = "numeric")]
    public decimal Fiber { get; set; }

    [Column("carbo", TypeName = "numeric")]
    public decimal Carbo { get; set; }

    [Column("sugars", TypeName = "numeric")]
    public decimal Sugars { get; set; }

    [Column("potass")]
    public int Potass { get; set; }

    [Column("vitamins")]
    public int Vitamins { get; set; }

    [Column("shelf")]
    public int Shelf { get; set; }

    [Column("weight", TypeName = "numeric")]
    public decimal Weight { get; set; }

    [Column("cups", TypeName = "numeric")]
    public decimal Cups { get; set; }

    [Column("rating", TypeName = "numeric")]
    public decimal Rating { get; set; }
}