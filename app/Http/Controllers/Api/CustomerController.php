<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Customer;

class CustomerController extends Controller
{
    // GET /api/customers
    public function index()
    {
        return response()->json(
            Customer::where('flg_del', 0)->latest()->get()
        );
    }

    // GET /api/customers/{id}
    public function show($id)
    {
        $customer = Customer::find($id);

        if (!$customer || $customer->flg_del) {
            return response()->json(['message' => 'Not found'], 404);
        }

        return response()->json($customer);
    }

    // POST /api/customers
    public function store(Request $request)
    {
        $customer = Customer::create($request->all());

        return response()->json($customer, 201);
    }

    // PUT /api/customers/{id}
    public function update(Request $request, $id)
    {
        $customer = Customer::find($id);

        if (!$customer) {
            return response()->json(['message' => 'Not found'], 404);
        }

        $customer->update($request->all());

        return response()->json($customer);
    }

    // DELETE /api/customers/{id} (soft delete)
    public function destroy($id)
    {
        $customer = Customer::find($id);

        if (!$customer) {
            return response()->json(['message' => 'Not found'], 404);
        }

        $customer->update([
            'flg_del' => 1
        ]);

        return response()->json(['message' => 'Deleted']);
    }
}
