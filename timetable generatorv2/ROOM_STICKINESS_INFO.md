# Room Stickiness and Timetable Ordering

## Room Allocation Behavior

### How Room Stickiness Works

The system implements **intelligent room stickiness** that keeps sections in the same classroom between breaks:

1. **Continuous Blocks Identification** (`_identify_continuous_blocks()` in `timetable_solver.py`)
   - The system identifies continuous periods of non-break timeslots
   - When a break is encountered, a new block begins
   - Example: If a day has periods 1-4, then lunch break, then periods 6-8:
     - Block 1: Periods 1, 2, 3, 4
     - Block 2: Periods 6, 7, 8

2. **Room Assignment Within Blocks**
   - Each section is assigned to ONE room per block
   - All classes within that block use the same room
   - This prevents students from changing classrooms multiple times before a break

3. **Room Changes Allowed After Breaks**
   - After a break, a new block starts
   - The section CAN be assigned to a different room in the new block
   - This allows flexibility while minimizing unnecessary movement

### Room Conflict Prevention

**Hard constraint enforced** (lines 224-242 in `timetable_solver.py`):
- Each room can host at most ONE section at any given timeslot
- No double-booking is possible
- Applies to both lecture rooms and lab rooms

### Example Day Structure

```
Monday:
  Period 1-4: Section A in Room 101 (Block 1)
  Period 5: LUNCH BREAK
  Period 6-8: Section A in Room 205 (Block 2) ← Room change allowed here
  
  Period 1: Section A - Math (Room 101)
  Period 2: Section A - Physics (Room 101) ← Same room
  Period 3: Section A - English (Room 101) ← Same room
  Period 4: Section A - Chemistry (Room 101) ← Same room
  Period 5: BREAK
  Period 6: Section A - Biology (Room 205) ← Different room OK after break
  Period 7: Section A - History (Room 205) ← Same room in new block
  Period 8: Section A - CS Lab (Room 205) ← Same room in new block
```

## Timetable Display Order

### Day Ordering: Monday → Saturday

**Fixed in `loader.py` (lines 63-72)**:
- Days are now ordered in natural weekday sequence: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
- Previously used alphabetical sorting (Friday, Monday, Saturday...)
- Now respects the logical week structure

### Period Ordering

- Periods are displayed in ascending order (P1, P2, P3, etc.)
- Each day shows all periods sequentially
- Break periods are clearly marked as "BREAK"

### Output Files

All exported timetables maintain this ordering:
- `output/sections/section_*.csv` - Per-section timetables
- `output/faculty/faculty_*.csv` - Per-faculty schedules
- `output/master_timetable.csv` - Combined view
- Streamlit UI displays in the same order

## Implementation Details

### Key Files

1. **`loader.py`** (lines 60-72)
   - Assigns day indices based on weekday order
   - Ensures Monday=0, Tuesday=1, etc.

2. **`timetable_solver.py`**
   - Lines 28-51: `_identify_continuous_blocks()` - Detects break-separated blocks
   - Lines 92-102: Creates block-level room variables
   - Lines 213-218: Enforces stickiness constraint
   - Lines 224-242: Prevents room conflicts

3. **`exporter.py`**
   - Lines 21-67: `build_grids_by_section()` - Uses day_index for ordering
   - Lines 70-108: `build_grids_by_faculty()` - Maintains same order
   - Lines 153-210: `export_all()` - Writes ordered CSV files

## Configuration

### Defining Breaks in `day_worksheet.csv`

```csv
day_name,period_index,is_break
Monday,1,0
Monday,2,0
Monday,3,0
Monday,4,0
Monday,5,1  ← Lunch break
Monday,6,0
Monday,7,0
Monday,8,0
```

The `is_break=1` flag tells the solver:
- No classes will be scheduled during this period
- This marks the boundary between continuous blocks
- Sections can change rooms after this period

## Benefits

1. **Reduced Student Movement**: Fewer room changes during active class periods
2. **Logical Grouping**: Morning and afternoon sessions naturally separated
3. **Flexibility**: Still allows room changes when it makes sense (after breaks)
4. **Conflict-Free**: Guaranteed no room double-booking
5. **Clear Display**: Timetables show in intuitive Monday-Saturday order
