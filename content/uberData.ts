// Representative sample of the Uber corporate-travel dataset.
// Unfiltered totals line up with the project's headline figures
// (~1,224 trips, ~9,084 miles, ~18 min average). Per-filter breakdown is illustrative.
export type TripRow = { category: string; quarter: "Q1" | "Q2" | "Q3" | "Q4"; trips: number; miles: number; minutes: number };
export const categories = ["Uncategorized","Meeting","Meal/Entertain","Errand","Customer Visit","Personal"] as const;
export const quarters = ["Q1","Q2","Q3","Q4"] as const;
export const tripRows: TripRow[] = [
  {
    "category": "Uncategorized",
    "quarter": "Q1",
    "trips": 69,
    "miles": 501,
    "minutes": 1223
  },
  {
    "category": "Uncategorized",
    "quarter": "Q2",
    "trips": 66,
    "miles": 479,
    "minutes": 1170
  },
  {
    "category": "Uncategorized",
    "quarter": "Q3",
    "trips": 72,
    "miles": 523,
    "minutes": 1276
  },
  {
    "category": "Uncategorized",
    "quarter": "Q4",
    "trips": 93,
    "miles": 675,
    "minutes": 1649
  },
  {
    "category": "Meeting",
    "quarter": "Q1",
    "trips": 62,
    "miles": 399,
    "minutes": 1011
  },
  {
    "category": "Meeting",
    "quarter": "Q2",
    "trips": 59,
    "miles": 379,
    "minutes": 963
  },
  {
    "category": "Meeting",
    "quarter": "Q3",
    "trips": 65,
    "miles": 418,
    "minutes": 1060
  },
  {
    "category": "Meeting",
    "quarter": "Q4",
    "trips": 84,
    "miles": 540,
    "minutes": 1370
  },
  {
    "category": "Meal/Entertain",
    "quarter": "Q1",
    "trips": 53,
    "miles": 275,
    "minutes": 752
  },
  {
    "category": "Meal/Entertain",
    "quarter": "Q2",
    "trips": 51,
    "miles": 265,
    "minutes": 723
  },
  {
    "category": "Meal/Entertain",
    "quarter": "Q3",
    "trips": 55,
    "miles": 285,
    "minutes": 780
  },
  {
    "category": "Meal/Entertain",
    "quarter": "Q4",
    "trips": 71,
    "miles": 368,
    "minutes": 1007
  },
  {
    "category": "Errand",
    "quarter": "Q1",
    "trips": 41,
    "miles": 179,
    "minutes": 523
  },
  {
    "category": "Errand",
    "quarter": "Q2",
    "trips": 40,
    "miles": 174,
    "minutes": 511
  },
  {
    "category": "Errand",
    "quarter": "Q3",
    "trips": 43,
    "miles": 187,
    "minutes": 549
  },
  {
    "category": "Errand",
    "quarter": "Q4",
    "trips": 56,
    "miles": 244,
    "minutes": 714
  },
  {
    "category": "Customer Visit",
    "quarter": "Q1",
    "trips": 35,
    "miles": 563,
    "minutes": 1148
  },
  {
    "category": "Customer Visit",
    "quarter": "Q2",
    "trips": 33,
    "miles": 531,
    "minutes": 1082
  },
  {
    "category": "Customer Visit",
    "quarter": "Q3",
    "trips": 36,
    "miles": 579,
    "minutes": 1181
  },
  {
    "category": "Customer Visit",
    "quarter": "Q4",
    "trips": 46,
    "miles": 740,
    "minutes": 1509
  },
  {
    "category": "Personal",
    "quarter": "Q1",
    "trips": 22,
    "miles": 183,
    "minutes": 429
  },
  {
    "category": "Personal",
    "quarter": "Q2",
    "trips": 21,
    "miles": 174,
    "minutes": 409
  },
  {
    "category": "Personal",
    "quarter": "Q3",
    "trips": 23,
    "miles": 191,
    "minutes": 448
  },
  {
    "category": "Personal",
    "quarter": "Q4",
    "trips": 28,
    "miles": 232,
    "minutes": 546
  }
];
