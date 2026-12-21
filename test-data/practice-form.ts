/** Fixed test data from the approved test cases (HMMJR-1110). The form stores nothing, so no clean-up is needed. */

export type Hobby = 'Sports' | 'Reading' | 'Music' | 'Painting';
export type Gender = 'Male' | 'Female' | 'Other';
export type MandatoryField = 'First Name' | 'Last Name' | 'Gender' | 'Mobile';

export interface Student {
  firstName: string;
  lastName: string;
  gender: Gender;
  mobile: string;
}

export const validStudent: Student = {
  firstName: 'John',
  lastName: 'Doe',
  gender: 'Male',
  mobile: '9876543210',
};

/** On-form order of the Hobbies options after the change. */
export const expectedHobbyOptions: Hobby[] = ['Sports', 'Reading', 'Music', 'Painting'];

export const mandatoryFields: MandatoryField[] = ['First Name', 'Last Name', 'Gender', 'Mobile'];

/** C1: hobbies checked in this order, and the exact text expected in the popup Hobbies row. */
export interface PopupHobbiesRow {
  tcId: string;
  c1Row: number;
  title: string;
  checkOrder: Hobby[];
  expectedRow: string;
  orderTag: '@new' | '@impacted';
}

export const c1PopupHobbiesRows: PopupHobbiesRow[] = [
  {
    tcId: 'TC-006',
    c1Row: 1,
    title: 'popup Hobbies row shows "Painting" when only Painting is selected',
    checkOrder: ['Painting'],
    expectedRow: 'Painting',
    orderTag: '@new',
  },
  {
    tcId: 'TC-013',
    c1Row: 2,
    title: 'popup Hobbies row shows "Sports, Painting" when Sports and Painting are selected',
    checkOrder: ['Sports', 'Painting'],
    expectedRow: 'Sports, Painting',
    orderTag: '@new',
  },
  {
    tcId: 'TC-014',
    c1Row: 3,
    title: 'popup Hobbies row shows "Sports, Painting" when Painting is checked before Sports',
    checkOrder: ['Painting', 'Sports'],
    expectedRow: 'Sports, Painting',
    orderTag: '@new',
  },
  {
    tcId: 'TC-015',
    c1Row: 4,
    title: 'popup Hobbies row shows "Reading, Music, Painting" when Reading, Music and Painting are selected',
    checkOrder: ['Reading', 'Music', 'Painting'],
    expectedRow: 'Reading, Music, Painting',
    orderTag: '@new',
  },
  {
    tcId: 'TC-016',
    c1Row: 5,
    title: 'popup Hobbies row shows "Sports, Reading, Music, Painting" when all four hobbies are selected',
    checkOrder: ['Sports', 'Reading', 'Music', 'Painting'],
    expectedRow: 'Sports, Reading, Music, Painting',
    orderTag: '@new',
  },
  {
    tcId: 'TC-017',
    c1Row: 6,
    title: 'popup Hobbies row shows "Sports, Music" when Sports and Music are selected without Painting',
    checkOrder: ['Sports', 'Music'],
    expectedRow: 'Sports, Music',
    orderTag: '@impacted',
  },
];

/** C2: no hobby selected, and these mandatory fields left empty; every other field holds a valid value. */
export interface HobbiesWithOtherErrorsRow {
  tcId: string;
  c2Row: number;
  title: string;
  missing: MandatoryField[];
}

export const c2HobbiesWithOtherErrors: HobbiesWithOtherErrorsRow[] = [
  {
    tcId: 'TC-005',
    c2Row: 1,
    title: 'Hobbies error shows together with the First Name error when both are missing',
    missing: ['First Name'],
  },
  {
    tcId: 'TC-009',
    c2Row: 2,
    title: 'Hobbies error shows together with the Last Name error when both are missing',
    missing: ['Last Name'],
  },
  {
    tcId: 'TC-010',
    c2Row: 3,
    title: 'Hobbies error shows together with the Gender error when both are missing',
    missing: ['Gender'],
  },
  {
    tcId: 'TC-011',
    c2Row: 4,
    title: 'Hobbies error shows together with the Mobile error when both are missing',
    missing: ['Mobile'],
  },
  {
    tcId: 'TC-012',
    c2Row: 5,
    title: 'Hobbies error shows together with the errors on First Name, Last Name, Gender and Mobile when all are missing',
    missing: ['First Name', 'Last Name', 'Gender', 'Mobile'],
  },
];
