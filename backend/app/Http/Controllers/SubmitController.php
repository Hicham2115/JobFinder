<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Submit;
use Validator;

class SubmitController extends Controller
{
    public function apply(Request $request, $jobId)
    {
        $rules = [
            'firstName'    => 'required|string|max:255',
            'lastName'     => 'required|string|max:255',
            'email'        => 'required|email|max:255',
            'phone'        => 'required|string|max:20',
            'address'      => 'required|string|max:255',
            'coverLetter'  => 'nullable|string',
            'cv'           => 'required|file|mimes:pdf,doc,docx|max:5120'
        ];

        $validator = Validator::make($request->all(), $rules);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $cvPath = $request->file('cv')->store('cvs', 'public');

        $data = $request->only(['firstName', 'lastName', 'email', 'phone', 'address', 'coverLetter']);
        $data['job_id'] = $jobId;
        $data['cv_path'] = $cvPath;

        $application = Submit::create([
            'job_id'       => $data['job_id'],
            'first_name'   => $data['firstName'],
            'last_name'    => $data['lastName'],
            'email'        => $data['email'],
            'phone'        => $data['phone'],
            'address'      => $data['address'],
            'cover_letter' => $data['coverLetter'],
            'cv_path'      => $data['cv_path']
        ]);

        return response()->json(['message' => 'Application submitted!', 'id' => $application->id]);
    }


    public function index()
    {
        $applications = Submit::all();
        return response()->json($applications);
    }
}
