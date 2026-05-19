<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $table = 'services';

    protected $fillable = [
        'category_id',
        'name',
        'base_price',
        'duration_hours',
        'status',
        'min_weight',
        'fixed_price'
    ];

    public function category()
    {
        return $this->belongsTo(ServiceCategory::class, 'category_id');
    }

    public function priceRule()
    {
        return $this->hasOne(ServicePriceRule::class);
    }

    public function specialItems()
    {
        return $this->hasMany(SpecialItem::class);
    }
}
