<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    protected $table = 'customers';

    protected $fillable = [
        'name',
        'avatar',
        'number_phone',
        'day_of_birth',
        'note',
        'classify',
        'flg_del'
    ];
}
