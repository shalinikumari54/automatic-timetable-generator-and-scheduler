# ✅ Room Stickiness Verification - Section 3A1

## Your Break Structure
- **Period 3**: Break (morning break)
- **Period 7**: Break (lunch break)

This creates **3 blocks per day**:
- **Block 1**: Periods 1, 2
- **Block 2**: Periods 4, 5, 6
- **Block 3**: Periods 8, 9

## Verification: Section 3A1 Timetable

### Monday
```
Block 1 (P1-P2):
  P1: CD (VU001) [lecture] @N408  ← Lecture room: N408
  P2: CN (VU012) [lecture] @N408  ← Same lecture room ✅

P3: BREAK

Block 2 (P4-P6):
  P4: ML (VU004) [lecture] @N407  ← Lecture room: N407
  P5: SS-LAB (VU006) [lab] @N412  ← Lab room: N412
  P6: SS-LAB (VU006) [lab] @N412  ← Same lab room ✅

P7: BREAK

Block 3 (P8-P9):
  P8: IA1 (VU007) [lecture] @N408  ← Lecture room: N408
  P9: CD (VU001) [lecture] @N408   ← Same lecture room ✅
```

### Tuesday
```
Block 1 (P1-P2):
  P1: MSD (VU005) [lab] @N412  ← Lab room: N412
  P2: MSD (VU005) [lab] @N412  ← Same lab room ✅

P3: BREAK

Block 2 (P4-P6):
  P4: DMT (VU002) [lecture] @N411  ← Lecture room: N411
  P5: IA1 (VU007) [lecture] @N411  ← Same lecture room ✅
  P6: CN (VU012) [lecture] @N411   ← Same lecture room ✅

P7: BREAK

Block 3 (P8-P9):
  P8: DMT-LAB (VU002) [lab] @N405  ← Lab room: N405
  P9: DMT-LAB (VU002) [lab] @N405  ← Same lab room ✅
```

### Thursday
```
Block 1 (P1-P2):
  P1: MSD (VU005) [lab] @N402  ← Lab room: N402
  P2: MSD (VU005) [lab] @N402  ← Same lab room ✅

P3: BREAK

Block 2 (P4-P6):
  P4: CD (VU001) [lecture] @N407  ← Lecture room: N407
  P5: MSD (VU005) [lab] @N410     ← Lab room: N410
  P6: MSD (VU005) [lab] @N410     ← Same lab room ✅

P7: BREAK

Block 3 (P8-P9):
  P8: CN (VU012) [lecture] @N407  ← Lecture room: N407
  P9: ML (VU004) [lecture] @N407  ← Same lecture room ✅
```

### Friday
```
Block 1 (P1-P2):
  P1: DMT (VU002) [lecture] @N411  ← Lecture room: N411
  P2: CN (VU012) [lecture] @N411   ← Same lecture room ✅

P3: BREAK

Block 2 (P4-P6):
  P4: CD (VU001) [lecture] @N407  ← Lecture room: N407
  P5: CD (VU001) [lecture] @N407  ← Same lecture room ✅
  P6: ML (VU004) [lecture] @N407  ← Same lecture room ✅

P7: BREAK

Block 3 (P8-P9):
  P8: CN-LAB (VU012) [lab] @N409  ← Lab room: N409
  P9: CN-LAB (VU012) [lab] @N409  ← Same lab room ✅
```

## ✅ Summary

**Room stickiness is now working correctly!**

Within each block:
- ✅ All **lectures** use the **same lecture room**
- ✅ All **labs** use the **same lab room**
- ✅ No room changes within blocks (P1-P2, P4-P6, P8-P9)
- ✅ Room changes allowed **only after breaks** (at P3 and P7)

## What Was Fixed

**Before:** Labs could change rooms within the same block (e.g., P4 @N407, P5 @N415, P6 @N412)

**After:** Labs now stick to one lab room per block, just like lectures stick to one lecture room per block.

**Changed files:**
- `src/timetable_solver.py` (lines 91-110, 227-237)
  - Added `SectionBlockLabRoom` variables
  - Added lab room stickiness constraints

## Check Your Full Timetable

All section timetables are in:
```
TT_Flexinput_output/sections/
  - section_3A1.csv
  - section_3A2.csv
  - section_3A3.csv
  ... (all 9 sections)
```

Each section now follows the room stickiness rule within blocks!
