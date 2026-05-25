# P1 Constraint - Visual Example

## Faculty VU001 Schedule (with P1 constraint)

Faculty VU001 teaches **CD (Course)** to sections 3A1, 3A2, and 3A3.

### Full Weekly Schedule

| Day | P1 | P2 | P3 | P4 | P5 | P6 | P7 | P8 | P9 |
|-----|----|----|----|----|----|----|----|----|-----|
| **Monday** | **CD (3A3) @N407** | | BREAK | | | | BREAK | CD (3A1) @N403 | |
| **Tuesday** | | | BREAK | CD (3A3) @N407 | CD (3A1) @N408 | | BREAK | | CD (3A1) @N413 |
| **Wednesday** | **CD (3A2) @N401** | | BREAK | CD (3A1) @N408 | | | BREAK | | |
| **Thursday** | | | BREAK | | CD (3A1) @N413 | CD (3A2) @N403 | BREAK | CD (3A1) @N407 | |
| **Friday** | | | BREAK | CD (3A3) @N401 | | CD (3A2) @N411 | BREAK | CD (3A2) @N413 | |
| **Saturday** | **CD (3A3) @N407** | | BREAK | CD (3A2) @N403 | | CD (3A3) @N407 | BREAK | CD (3A3) @N407 | CD (3A2) @N413 |

### P1 Analysis

**P1 Assignments (highlighted above):**
1. ✅ Monday P1: CD for Section 3A3
2. ✅ Wednesday P1: CD for Section 3A2
3. ✅ Saturday P1: CD for Section 3A3

**Total P1 count:** 3 ← **At maximum limit!**

**Days without P1:**
- Tuesday: Starts at P4
- Thursday: Starts at P5
- Friday: Starts at P4

### Total Weekly Classes

Faculty VU001 teaches **15 classes total** across the week:
- Monday: 1 class
- Tuesday: 3 classes
- Wednesday: 2 classes
- Thursday: 3 classes
- Friday: 3 classes
- Saturday: 5 classes

**Only 3 out of 15 classes are in P1** (20%) ✅

## Comparison: Without P1 Constraint

If there was no P1 limit, the schedule could look like:

| Day | P1 | P2 | P3 | P4 | P5 | P6 | P7 | P8 | P9 |
|-----|----|----|----|----|----|----|----|----|-----|
| **Monday** | **CD (3A1)** | | BREAK | | | | BREAK | CD (3A2) | |
| **Tuesday** | **CD (3A2)** | | BREAK | CD (3A3) | | | BREAK | | CD (3A1) |
| **Wednesday** | **CD (3A3)** | | BREAK | CD (3A1) | | | BREAK | | |
| **Thursday** | **CD (3A1)** | | BREAK | | CD (3A2) | CD (3A3) | BREAK | CD (3A1) | |
| **Friday** | **CD (3A2)** | | BREAK | CD (3A3) | | CD (3A1) | BREAK | CD (3A2) | |
| **Saturday** | **CD (3A3)** | | BREAK | CD (3A2) | | CD (3A3) | BREAK | CD (3A3) | CD (3A2) |

**P1 count without constraint:** 6 (every day) ❌

This would mean:
- Faculty must arrive early 6 days/week
- No flexibility in schedule
- Potential burnout

## Benefits of P1 Constraint

### With Constraint (Current)
✅ Early start: 3 days/week (50%)
✅ Later start: 3 days/week (50%)
✅ Better work-life balance
✅ Faculty can plan personal commitments

### Without Constraint (Hypothetical)
❌ Early start: 6 days/week (100%)
❌ No later start days
❌ Higher stress/fatigue
❌ Less scheduling flexibility

## Other Faculty Examples

### Faculty VU006 - Lower P1 Load

| Day | P1 | Other Periods |
|-----|-----|---------------|
| Monday | **SS-LAB (3A1)** | ... |
| Tuesday | **SS-LAB (3A3)** | ... |
| Wednesday | | ... |
| Thursday | | ... |
| Friday | | ... |
| Saturday | | ... |

**P1 count:** 2 (under the limit) ✅

### Faculty VU008 - Minimal P1 Load

| Day | P1 | Other Periods |
|-----|-----|---------------|
| Monday | | ... |
| Tuesday | | ... |
| Wednesday | | ... |
| Thursday | | ... |
| Friday | **IDP (3A3)** | ... |
| Saturday | | ... |

**P1 count:** 1 (well under the limit) ✅

## Key Takeaways

1. **Maximum is 3, not exactly 3**: Faculty can have 0, 1, 2, or 3 P1 assignments
2. **Weekly limit, not daily**: 3 P1 slots total per week across all days
3. **Across all sections**: If faculty teaches 5 sections, P1 total still ≤ 3
4. **Other periods unlimited**: Faculty can teach many classes, just not all in P1
5. **Fair distribution**: Prevents any one faculty from being overloaded with early classes

## Verification

To check your generated timetable:

```bash
# Test all faculties
python test_p1_constraint.py

# Check specific faculty file
type TT_Flexinput_output\faculty\faculty_VU001.csv
```

Count the P1 column entries - should be ≤ 3 for every faculty!
