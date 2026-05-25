# P1 (First Period) Constraint

## Overview

Each faculty member can teach **at most 3 first periods (P1) per week** across all sections they teach.

This constraint helps distribute the early morning teaching load fairly among faculty members.

## Implementation Details

### What is P1?

**P1** refers to the **first period of each day**:
- Monday P1
- Tuesday P1
- Wednesday P1
- Thursday P1
- Friday P1
- Saturday P1

With 6 days, there are **6 possible P1 slots per week**.

### The Constraint

For each faculty member:
```
Total P1 assignments across all sections ≤ 3
```

This means:
- ✅ A faculty can teach P1 on Monday, Tuesday, and Wednesday (3 times)
- ✅ A faculty can teach P1 on Friday only (1 time)
- ✅ A faculty can teach P1 zero times
- ❌ A faculty cannot teach P1 on Monday, Tuesday, Wednesday, AND Thursday (4 times)

### How It Works

The constraint counts all P1 assignments for each faculty:
1. **Lectures in P1**: Any lecture scheduled in period 1
2. **Labs starting in P1**: Any lab session that begins in period 1

**Example:**
```
Faculty VU001 teaches:
  - Monday P1: Section 3A1, Course CD
  - Wednesday P1: Section 3A2, Course CD
  - Saturday P1: Section 3A3, Course CD
  
Total: 3 P1 assignments ✅ (at the limit)
```

## Test Results

Running `python test_p1_constraint.py` shows:

```
✅ P1 Constraint Satisfied!
   All 25 faculties with P1 assignments have ≤ 3 first periods
   Max P1 assignments: 3
   Min P1 assignments: 1
```

### Sample Faculty P1 Assignments

| Faculty | P1 Count | Days |
|---------|----------|------|
| VU001 | 3 | Monday, Wednesday, Saturday |
| VU002 | 3 | Tuesday, Wednesday, Thursday |
| VU005 | 3 | Monday, Thursday, Saturday |
| VU006 | 2 | Monday, Tuesday |
| VU008 | 1 | Friday |

## Benefits

1. **Fair Distribution**: No faculty is overloaded with early morning classes
2. **Work-Life Balance**: Limits early morning commitments to 3 days per week
3. **Flexibility**: Still allows variety in scheduling other periods normally
4. **Solver Friendly**: The constraint is efficiently handled by CP-SAT

## Other Periods

**Important**: This constraint applies **ONLY to P1**. All other periods (P2, P4, P5, P6, P8, P9) are scheduled normally without this limit.

A faculty can teach:
- P1: Max 3 times per week
- P2: Unlimited
- P4: Unlimited
- P5: Unlimited
- P6: Unlimited
- P8: Unlimited
- P9: Unlimited

## Configuration

The constraint is **hard-coded** and always active. To modify it:

**File:** `src/timetable_solver.py` (lines 207-229)

Change the limit:
```python
# Current: max 3 P1 assignments
model.Add(sum(p1_terms) <= 3)

# To change to 4:
model.Add(sum(p1_terms) <= 4)
```

Or apply to other periods:
```python
# Example: Limit P9 (last period) to max 2 per week
P9_timeslots = [t.timeslot_id for t in timeslots if t.period_index == 9 and not t.is_break]
for f in faculty_ids:
    p9_terms = [...]  # similar logic
    if p9_terms:
        model.Add(sum(p9_terms) <= 2)
```

## Verification

After generating a timetable, verify the constraint:

```bash
python test_p1_constraint.py
```

This will:
1. Load your data
2. Solve the timetable
3. Count P1 assignments per faculty
4. Report any violations (if any)

## Example Output

Check `TT_Flexinput_output/faculty/faculty_VU001.csv`:

```csv
Day,P1,P2,P3,P4,P5,P6,P7,P8,P9
Monday,CD (Sec 3A3) [lecture] @N408,...
Tuesday,,...
Wednesday,CD (Sec 3A2) [lecture] @N411,...
Thursday,,...
Friday,,...
Saturday,CD (Sec 3A3) [lecture] @N401,...
```

Count the P1 column: 3 non-empty cells = 3 P1 assignments ✅

## Implementation Code

**Location:** `src/timetable_solver.py` lines 207-229

```python
# Faculty P1 (first period) constraint: max 3 times per week per faculty
# Identify all P1 timeslots (period_index == 1)
P1_timeslots = [t.timeslot_id for t in timeslots if t.period_index == 1 and not t.is_break]
for f in faculty_ids:
    p1_terms: List[cp_model.IntVar] = []
    for (s, c_key), fac in fac_map.items():
        if fac != f:
            continue
        # Check lectures in P1
        for t in P1_timeslots:
            if (s, c_key, t) in X_lec:
                p1_terms.append(X_lec[(s, c_key, t)])
        # Check labs starting in P1
        defaults = course_by_id[c_key]
        r = req_map.get((s, c_key))
        weekly_lab_sessions = (defaults.lab_sessions_per_week if defaults.is_lab else 0) if r is None else r.weekly_lab_sessions
        lab_block_size = (defaults.lab_block_size if defaults.is_lab else 0) if r is None else (r.lab_block_size or (defaults.lab_block_size if defaults.is_lab else 0))
        if weekly_lab_sessions > 0 and lab_block_size > 0:
            for start_t in P1_timeslots:
                if (s, c_key, start_t) in Y_lab_start:
                    p1_terms.append(Y_lab_start[(s, c_key, start_t)])
    if p1_terms:
        model.Add(sum(p1_terms) <= 3)
```

## Summary

✅ **Constraint Active**: Each faculty max 3 P1 assignments per week  
✅ **Tested**: All faculties comply with the limit  
✅ **Efficient**: Solver finds optimal solutions quickly  
✅ **Fair**: Distributes early morning load evenly
