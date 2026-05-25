# Room Stickiness - Visual Example

## Sample Day Structure

Suppose you have this day worksheet for Monday:

```csv
day_name,period_index,is_break
Monday,1,0
Monday,2,0
Monday,3,0
Monday,4,0
Monday,5,1    ← LUNCH BREAK
Monday,6,0
Monday,7,0
Monday,8,0
```

## How the System Works

### Step 1: Block Identification

The system identifies continuous blocks:

```
BLOCK 1: Periods 1, 2, 3, 4 (before break)
         ↓
    [BREAK at Period 5]
         ↓
BLOCK 2: Periods 6, 7, 8 (after break)
```

### Step 2: Room Assignment Per Block

For Section A (60 students), the solver assigns:
- **Block 1**: Room 101
- **Block 2**: Room 205 (can be same or different)

### Step 3: Schedule Generation

**Section A's Monday Schedule:**

| Period | Course | Faculty | Room | Block |
|--------|--------|---------|------|-------|
| 1 | Mathematics | Dr. Smith | **Room 101** | Block 1 |
| 2 | Physics | Dr. Jones | **Room 101** | Block 1 ← Same room |
| 3 | Chemistry | Dr. Brown | **Room 101** | Block 1 ← Same room |
| 4 | English | Dr. White | **Room 101** | Block 1 ← Same room |
| 5 | **LUNCH BREAK** | - | - | - |
| 6 | Biology | Dr. Green | **Room 205** | Block 2 ← Can change |
| 7 | History | Dr. Black | **Room 205** | Block 2 ← Same room |
| 8 | CS Lab | Dr. Gray | **Room 205** | Block 2 ← Same room |

## Benefits

### Without Room Stickiness (Old Approach)
Students might have to move like this:
```
Period 1: Room 101 → walk
Period 2: Room 305 → walk
Period 3: Room 101 → walk  (back to first room!)
Period 4: Room 205 → walk
```
**Total movements: 4**

### With Room Stickiness (Current Implementation)
Students stay in one room:
```
Period 1: Room 101
Period 2: Room 101 ← No movement
Period 3: Room 101 ← No movement
Period 4: Room 101 ← No movement
[LUNCH BREAK - natural movement time]
Period 6: Room 205 ← Movement during break
Period 7: Room 205 ← No movement
Period 8: Room 205 ← No movement
```
**Total movements: 1 (during break)**

## Multiple Breaks Example

If you have multiple breaks in a day:

```csv
day_name,period_index,is_break
Monday,1,0
Monday,2,0
Monday,3,1    ← SHORT BREAK
Monday,4,0
Monday,5,0
Monday,6,1    ← LUNCH BREAK
Monday,7,0
Monday,8,0
```

The system creates **3 blocks**:

```
BLOCK 1: Periods 1, 2
    [SHORT BREAK]
BLOCK 2: Periods 4, 5
    [LUNCH BREAK]
BLOCK 3: Periods 7, 8
```

Section A could be assigned:
- Block 1 → Room 101
- Block 2 → Room 305 (different room OK)
- Block 3 → Room 101 (can reuse earlier room)

## Room Conflict Prevention

The system ensures no conflicts:

**Monday, Period 2:**
- Room 101: Section A (Mathematics)
- Room 102: Section B (Physics)
- Room 103: Section C (Chemistry)
- Room 104: **AVAILABLE** ← shown in available_rooms.csv

**Impossible schedule (prevented by solver):**
- ❌ Room 101: Section A AND Section B ← CONFLICT!

The CP-SAT solver **guarantees** this never happens.

## Configuration Tips

### To Enable Room Stickiness
Just provide a `rooms.csv` file:
```csv
room_id,room_name,capacity,is_lab
R101,Room 101,60,0
R102,Room 102,60,0
R103,Lab 1,40,1
```

### To Define Breaks
In `day_worksheet.csv`, set `is_break=1`:
```csv
day_name,period_index,is_break
Monday,5,1    ← This is a break
```

### To Disable Room Stickiness
Simply don't provide a `rooms.csv` file. The system will still generate valid timetables but won't assign specific rooms.

## Viewing the Results

### In Streamlit UI
1. Run: `streamlit run src/app_streamlit.py`
2. Upload CSVs and generate timetable
3. Check "Sections" tab to see room assignments
4. Format: `COURSE (FACULTY) [lecture] @ROOM_ID`

Example display:
```
Period 1: Mathematics (F001) [lecture] @R101
Period 2: Physics (F002) [lecture] @R101
```

### In CSV Exports
Check `output/sections/section_A.csv`:

| Day | P1 | P2 | P3 | P4 | P5 | P6 |
|-----|----|----|----|----|----|----|
| Monday | Math (F001) [lecture] @R101 | Physics (F002) [lecture] @R101 | ... | ... | BREAK | Bio (F005) [lecture] @R205 |

All periods in Block 1 show `@R101`, then after break, Block 2 shows `@R205`.

## Summary

✅ **Room stickiness is automatic** - no configuration needed beyond providing rooms.csv  
✅ **Minimizes student movement** - stay in one room between breaks  
✅ **Prevents conflicts** - no double-booking guaranteed  
✅ **Flexible after breaks** - can change rooms when it makes sense  
✅ **Works with day ordering** - Monday → Saturday display
