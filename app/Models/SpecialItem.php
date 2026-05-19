<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SpecialItem extends Model
{
    protected $table = 'special_items';
    protected $fillable = ['service_id', 'name', 'price'];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}
