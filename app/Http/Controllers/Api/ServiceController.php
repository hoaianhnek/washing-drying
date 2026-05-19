<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\SpecialItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ServiceController extends Controller
{
    public function categories()
    {
        $categories = ServiceCategory::all();

        return response()->json($categories);
    }

    public function index(Request $request)
    {
        $query = Service::with(['category', 'specialItems']);

        // 🔹 filter theo category
        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        $services = $query->orderBy('id', 'desc')->get();

        return response()->json($services);
    }

    public function store(Request $request)
    {
        DB::beginTransaction();

        try {
            $service = Service::create([
                'category_id' => $request->category_id,
                'name' => $request->name,
                'base_price' => $request->base_price,
                'duration_hours' => $request->duration_hours,
                'status' => 1,
                'min_weight' => $request->min_weight,
                'fixed_price' => $request->fixed_price
            ]);

            // special items
            if ($request->special_items) {
                foreach ($request->special_items as $item) {
                    SpecialItem::create([
                        'service_id' => $service->id,
                        'name' => $item['name'],
                        'price' => $item['price']
                    ]);
                }
            }

            DB::commit();

            return response()->json([
                'message' => 'Created successfully'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function update(Request $request, $id)
    {
        DB::beginTransaction();

        try {
            $service = Service::findOrFail($id);

            // ✅ update service
            $service->update([
                'category_id' => $request->category_id,
                'name' => $request->name,
                'base_price' => $request->base_price,
                'duration_hours' => $request->duration_hours,
                'status' => $request->status ?? 1,
                'min_weight' => $request->min_weight,
                'fixed_price' => $request->fixed_price
            ]);

            // ✅ update special items
            if ($request->special_items) {

                // xóa hết rồi insert lại (cách đơn giản nhất)
                SpecialItem::where('service_id', $service->id)->delete();

                foreach ($request->special_items as $item) {
                    SpecialItem::create([
                        'service_id' => $service->id,
                        'name' => $item['name'],
                        'price' => $item['price']
                    ]);
                }
            }

            DB::commit();

            return response()->json([
                'message' => 'Updated successfully'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        Service::findOrFail($id)->update([
            'status' => 0
        ]);

        return response()->json(['message' => 'Deleted']);
    }

}
