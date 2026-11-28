// ============================================================================
// NEXT.JS API ROUTE: app/api/ai/smart-assistant/route.ts
// Smart Event Budget Allocator & Missing Service Detector for Uzbekistan
// ============================================================================

import { NextRequest, NextResponse } from 'next/server';

interface PlanInput {
  model: 'model_a_independent' | 'model_b_toyxona';
  guestCount: number;
  budgetUzs: number;
  region: string;
  selectedCategories: string[];
}

export async function POST(req: NextRequest) {
  const body: PlanInput = await req.json();
  const { model, guestCount, budgetUzs, selectedCategories } = body;

  // Uzbekistan realistic budget allocation weights (illustrative)
  const allocation =
    model === 'model_b_toyxona'
      ? {
          toyxona_catering_hall: Math.round(budgetUzs * 0.62),
          decoration_stage: Math.round(budgetUzs * 0.14),
          media_photo_video: Math.round(budgetUzs * 0.10),
          entertainment_music: Math.round(budgetUzs * 0.08),
          contingency_reserve: Math.round(budgetUzs * 0.06),
        }
      : {
          catering_osh_banket: Math.round(budgetUzs * 0.42),
          equipment_tents_chairs_sound: Math.round(budgetUzs * 0.22),
          decoration_courtyard: Math.round(budgetUzs * 0.16),
          media_photo_video: Math.round(budgetUzs * 0.11),
          contingency_reserve: Math.round(budgetUzs * 0.09),
        };

  const requiredForModelA = ['catering', 'equipment_rental', 'decoration', 'media_photo_video'];
  const requiredForModelB = ['toyxona', 'decoration', 'media_photo_video'];
  const checklist = model === 'model_a_independent' ? requiredForModelA : requiredForModelB;

  const missingCategories = checklist.filter((cat) => !selectedCategories.includes(cat));
  const perGuestBudget = Math.round(budgetUzs / Math.max(1, guestCount));

  return NextResponse.json({
    perGuestBudgetUzs: perGuestBudget,
    recommendedAllocationUzs: allocation,
    missingCategories,
    advice:
      model === 'model_a_independent'
        ? `${guestCount} mehmon uchun hovli to'yida kamida ${Math.ceil(guestCount / 10)} ta stol va ${guestCount} ta stul hamda ob-havo uchun shatyor (tent) band qilish tavsiya etiladi.`
        : `To'yxona paketida bazaviy stol-stul va ovoz tizimi mavjud. Byudjetning asosiy qismini menyu (mehmon boshiga ~${Math.round(
            (budgetUzs * 0.62) / Math.max(1, guestCount)
          ).toLocaleString('ru-RU')} so'm) va sahna dekoratsiyasiga yo'naltiring.`,
  });
}
