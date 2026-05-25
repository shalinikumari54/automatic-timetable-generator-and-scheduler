# UNIFIED Room Stickiness - One Room Per Block

## Overview

Each section uses **ONE room for ALL classes** (lectures + labs) within a continuous block between breaks.

This means:
- ✅ Lectures and labs in the same block use the SAME room
- ✅ Even if a lecture-only class, it uses the block's unified room (could be a lab room)
- ✅ No room changes before breaks
- ✅ Room changes only happen after breaks

## Previous vs Current Behavior

### ❌ Previous (Separate Stickiness)

Sections had **separate** room stickiness for lectures and labs:

**Monday Block 2 (P4-P6) for Section 3A6:**
```
P4: CN [lecture] @N407     ← Lecture room
P5: SS-LAB [lab] @N412     ← Lab room (different!)
P6: SS-LAB [lab] @N412     ← Lab room
```

**Problem**: Section had to move from N407 to N412 mid-block!

### ✅ Current (Unified Stickiness)

Sections use **ONE** room for everything in a block:

**Monday Block 2 (P4-P6) for Section 3A6:**
```
P4: CN [lecture] @N413     ← Unified room
P5: SS-LAB [lab] @N413     ← Same room!
P6: SS-LAB [lab] @N413     ← Same room!
```

**Benefit**: Section stays in N413 for entire block - no movement!

## Real Example: Section 3A6 Wednesday

### Block Structure

Wednesday has 3 blocks:
- **Block 1**: P1, P2 (before first break)
- **Block 2**: P4, P5, P6 (between breaks)
- **Block 3**: P8, P9 (after lunch)

### Actual Schedule

```
Day: Wednesday

Block 1 (P1-P2):
  P1: CN (VU012) [lecture] @N401    ← ONE room for block
  P2: ML (VU013) [lecture] @N401    ← Same room

P3: BREAK ← Room change allowed here

Block 2 (P4-P6):
  P4: CN-LAB (VU012) [lab] @N409    ← ONE room for block
  P5: CN-LAB (VU012) [lab] @N409    ← Same room
  P6: CN (VU012) [lecture] @N409    ← LECTURE uses LAB ROOM!

P7: BREAK ← Room change allowed here

Block 3 (P8-P9):
  P8: IA1 (VU016) [lecture] @N401   ← ONE room for block
  P9: CD (VU010) [lecture] @N401    ← Same room
```

### Key Observation

**Block 2 (P4-P6)**: Notice that:
- P4, P5: Lab sessions use Room N409
- P6: Lecture ALSO uses Room N409 (even though it's a lab room)

This is the **unified stickiness** - the lecture doesn't move to a "lecture room", it stays in the lab room to maintain continuity!

## Another Example: Section 3A6 Monday

```
Monday:

Block 1 (P1-P2):
  P1: IA1 [lecture] @N403
  P2: ML [lecture] @N403         ← TWO lectures, ONE room

P3: BREAK

Block 2 (P4-P6):
  P4: CN [lecture] @N413
  P5: SS-LAB [lab] @N413         ← Lecture + Lab, ONE room
  P6: SS-LAB [lab] @N413

P7: BREAK

Block 3 (P8-P9):
  P8: DMT-LAB [lab] @N406
  P9: DMT-LAB [lab] @N406        ← TWO labs, ONE room
```

**All blocks maintain one-room principle!**

## Benefits

### 1. Minimized Student Movement
- Students don't change rooms within a block
- Only 2 room changes maximum per day (after breaks)
- Less confusion, less lost time

### 2. Simplified Logistics
- One room to track per block
- Easier room assignment
- Less chance of conflicts

### 3. Flexibility with Room Types
- Lab rooms can host lectures if needed
- Lecture rooms can host labs if they have equipment
- System chooses appropriate room automatically

### 4. Fair Behavior
- All sections treated the same
- Consistent experience across different schedules

## Room Selection Logic

The solver considers **all rooms** with sufficient capacity for each section:

```python
# Both lecture rooms (is_lab=0) and lab rooms (is_lab=1)
candidate_rooms = [room for room in all_rooms 
                   if room.capacity >= section.num_students]
```

Then assigns ONE of these rooms per block.

### Example Decision

**Section 3A6 (60 students) needs rooms:**

Available rooms with capacity ≥ 60:
- N401 (capacity 60, lecture room)
- N403 (capacity 60, lecture room)
- N406 (capacity 60, lab room)
- N409 (capacity 60, lab room)
- N412 (capacity 60, lab room)
- N413 (capacity 60, lab room)
- etc.

**Monday Block 2:** Solver chooses N413 (lab room)
- Used for: CN lecture + SS-LAB lab
- Section stays in N413 for entire block

## Testing

Run verification:

```bash
python test_unified_room_stickiness.py
```

Expected output:
```
✅ UNIFIED Room Stickiness Satisfied!
   Each section uses exactly ONE room per block
   Lectures and labs in same block use THE SAME room
   Room changes only happen after breaks
```

## Room Types Still Matter for Conflicts

Even though rooms are unified within blocks, room types still affect **availability**:

- Lab rooms can be occupied by lab sessions
- Lecture rooms can be occupied by lectures
- No double-booking allowed

The system ensures:
1. One section per room per timeslot (no conflicts)
2. One room per section per block (stickiness)

## Implementation

### File Modified
`src/timetable_solver.py`

### Key Changes

**Before:**
```python
candidate_rooms_lecture_by_section  # Only lecture rooms
candidate_rooms_lab_by_section      # Only lab rooms
SectionBlockRoom                     # Separate for lectures
SectionBlockLabRoom                  # Separate for labs
```

**After:**
```python
candidate_rooms_by_section          # ALL rooms with capacity
SectionBlockRoom                     # UNIFIED for both lectures and labs
```

### Constraint

```python
# ONE room per section per block (for ALL class types)
for block in blocks:
    for section in sections:
        for room in candidate_rooms[section]:
            SectionBlockRoom[(section, block, room)] = BoolVar
        
        # At most one room assignment per block
        model.Add(sum(SectionBlockRoom[(section, block, r)] 
                     for r in candidate_rooms[section]) <= 1)
        
        # All lectures in block must use this room
        for lecture in block:
            model.Add(lecture_uses_room(r) <= SectionBlockRoom[(section, block, r)])
        
        # All labs in block must use this room
        for lab in block:
            model.Add(lab_uses_room(r) <= SectionBlockRoom[(section, block, r)])
```

## Summary

✅ **ONE room per section per block**
✅ **Lectures and labs unified**
✅ **Even lectures use lab rooms if needed**
✅ **Room changes only after breaks**
✅ **Minimized student movement**
✅ **All constraints satisfied**

This is the strictest and most student-friendly room stickiness policy!
