<?php

namespace App\Http\Controllers;

use App\Models\Exam;
use App\Models\ExamQuestion;
use App\Services\AuditLogger;
use Illuminate\Http\Request;

class ExamQuestionController extends Controller
{
    /**
     * Store a newly created question for an exam.
     */
    public function store(Request $request, Exam $exam)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'غير مصرح لك بإضافة أسئلة لهذا الامتحان.');
        }

        $validated = $request->validate([
            'question_text' => ['required', 'string'],
            'option_a' => ['required', 'string'],
            'option_b' => ['required', 'string'],
            'option_c' => ['required', 'string'],
            'option_d' => ['required', 'string'],
            'correct_option' => ['required', 'string', 'in:A,B,C,D,a,b,c,d'],
            'points' => ['required', 'numeric', 'min:0.5', 'max:100'],
        ]);

        $question = ExamQuestion::create([
            'exam_id' => $exam->id,
            'question_text' => $validated['question_text'],
            'option_a' => $validated['option_a'],
            'option_b' => $validated['option_b'],
            'option_c' => $validated['option_c'],
            'option_d' => $validated['option_d'],
            'correct_option' => strtoupper($validated['correct_option']),
            'points' => (float) $validated['points'],
        ]);

        AuditLogger::log(
            action: 'EXAM_QUESTION_CREATED',
            description: "إضافة سؤال جديد للامتحان: {$exam->title} (#{$exam->id}) بقيمة {$question->points} نقطة",
            entity: $question,
            userId: $user->id
        );

        return back()->with('success', 'تم إضافة السؤال وخيارات الإجابة بنجاح.');
    }

    /**
     * Update the specified question.
     */
    public function update(Request $request, ExamQuestion $question)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'غير مصرح لك بتعديل أسئلة هذا الامتحان.');
        }

        $validated = $request->validate([
            'question_text' => ['required', 'string'],
            'option_a' => ['required', 'string'],
            'option_b' => ['required', 'string'],
            'option_c' => ['required', 'string'],
            'option_d' => ['required', 'string'],
            'correct_option' => ['required', 'string', 'in:A,B,C,D,a,b,c,d'],
            'points' => ['required', 'numeric', 'min:0.5', 'max:100'],
        ]);

        $question->update([
            'question_text' => $validated['question_text'],
            'option_a' => $validated['option_a'],
            'option_b' => $validated['option_b'],
            'option_c' => $validated['option_c'],
            'option_d' => $validated['option_d'],
            'correct_option' => strtoupper($validated['correct_option']),
            'points' => (float) $validated['points'],
        ]);

        AuditLogger::log(
            action: 'EXAM_QUESTION_UPDATED',
            description: "تعديل السؤال (#{$question->id}) في الامتحان (#{$question->exam_id})",
            entity: $question,
            userId: $user->id
        );

        return back()->with('success', 'تم حفظ تعديل السؤال بنجاح.');
    }

    /**
     * Remove the specified question.
     */
    public function destroy(Request $request, ExamQuestion $question)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'غير مصرح لك بحذف أسئلة هذا الامتحان.');
        }

        $examId = $question->exam_id;
        $question->delete();

        AuditLogger::log(
            action: 'EXAM_QUESTION_DELETED',
            description: "حذف السؤال (#{$question->id}) من الامتحان (#{$examId})",
            entity: $question,
            userId: $user->id
        );

        return back()->with('success', 'تم حذف السؤال من الامتحان بنجاح.');
    }
}
