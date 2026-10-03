<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Ensure legacy official data tables (wilaya & etablissement) exist before dependent tables.
     */
    public function up(): void
    {
        if (!Schema::hasTable('wilaya')) {
            $wilayaSql = file_get_contents(database_path('source-data/wilaya.sql'));
            DB::unprepared($wilayaSql);
        }

        if (!Schema::hasTable('etablissement')) {
            $etablissementSql = file_get_contents(database_path('source-data/etablissement.sql'));
            DB::unprepared($etablissementSql);
        }
    }

    /**
     * Do NOT drop legacy tables under any circumstances.
     */
    public function down(): void
    {
        // Legacy tables are preserved intact
    }
};
