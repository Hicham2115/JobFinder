<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Jobs extends Model
{
    protected $table = 'jobstable';
    protected $fillable = [
        'company_name',
        'employee_type',
        'location',
        'job_type',
        'experience',
        'qualifications',
        'salary',
        'date_posted',
        'job_description',
        'responsibilities_duties',
        'required_skills',
        'logo_url',
    ];
}
