// A fixed list of designations used by the MUI Autocomplete editor.
export const DESIGNATIONS = [
  'Software Engineer',
  'Senior Software Engineer',
  'Tech Lead',
  'Engineering Manager',
  'Product Manager',
  'Product Designer',
  'QA Engineer',
  'DevOps Engineer',
  'Data Analyst',
  'Data Scientist',
  'Business Analyst',
  'HR Manager',
  'Recruiter',
  'Sales Executive',
  'Marketing Manager',
  'Support Engineer',
  'Solutions Architect',
  'CTO',
  'CEO',
  'Intern',
]

const FIRST_NAMES = [
  'Aarav', 'Diya', 'Rohan', 'Isha', 'Kabir', 'Meera', 'Arjun', 'Priya',
  'Vivaan', 'Ananya', 'Aditya', 'Sara', 'Reyansh', 'Kavya', 'Ishaan', 'Nisha',
]
const LAST_NAMES = [
  'Sharma', 'Verma', 'Patel', 'Gupta', 'Singh', 'Reddy', 'Nair', 'Iyer',
  'Das', 'Bose', 'Mehta', 'Kapoor', 'Rao', 'Menon', 'Chopra', 'Joshi',
]
export const DEPARTMENTS = ['Engineering', 'Product', 'Sales', 'Marketing', 'HR', 'Support', 'Finance']
const CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata']
const COUNTRIES = ['India', 'USA', 'UK', 'Germany', 'Singapore']
const STATUSES = ['Active', 'On Leave', 'Remote', 'Notice Period']

// Simple, deterministic generator for 100 static rows (no randomness).
function pick(arr, i) {
  return arr[i % arr.length]
}

export const ROWS = Array.from({ length: 100 }, (_, i) => {
  const id = i + 1
  const first = pick(FIRST_NAMES, i)
  const last = pick(LAST_NAMES, i * 3 + 1)
  return {
    id,
    firstName: first,
    lastName: last,
    email: `${first.toLowerCase()}.${last.toLowerCase()}${id}@example.com`,
    designation: pick(DESIGNATIONS, i),
    department: pick(DEPARTMENTS, i),
    salary: 400000 + (i % 20) * 55000,
    age: 22 + (i % 40),
    city: pick(CITIES, i),
    country: pick(COUNTRIES, i),
    startDate: `20${18 + (i % 7)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 27) + 1).padStart(2, '0')}`,
    status: pick(STATUSES, i),
    phone: `+91-9${String(800000000 + id * 37).slice(0, 9)}`,
    active: i % 3 !== 0,
  }
})
