<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Jobs;
use App\Models\Contact;
use Validator;

class JobsController extends Controller
{
    public function index()
    {
        $jobs = Jobs::all();
        return response()->json($jobs);
    }

    public function show($id)
    {
        $job = Jobs::find($id);
        return response()->json($job);
    }

    public function showContact()
    {
        $contacts = Contact::all();
        return response()->json($contacts);
    }


    public function contact(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $contact = contact::create($request->all());

        return response()->json(['message' => 'Message sent successfully!']);
    }

    public function delete($id)
    {
        $job = Jobs::find($id);
        $job->delete();
        return response()->json(['message' => 'Job deleted successfully!']);
    }

    public function edit($id, Request $request)
    {
        $job = Jobs::find($id);
        $job->update($request->all());
        return response()->json(['message' => 'Job updated successfully!']);
    }

    public function add(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'company_name' => 'required|string|max:255',
            'employee_type' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'job_type' => 'required|string|max:255',
            'experience' => 'required|string|max:255',
            'qualifications' => 'required|string',
            'salary' => 'required|numeric',
            'date_posted' => 'required|date',
            'job_description' => 'required|string',
            'responsibilities_duties' => 'required|string',
            'required_skills' => 'required|string',
            'logo_url' => 'required|string|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $job = Jobs::create($request->all());

        return response()->json(['message' => 'Job added successfully!']);
    }
}
