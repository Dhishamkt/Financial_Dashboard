export const transactions = [
  { id: 1,  date: "2024-03-01", description: "Salary",          amount: 5200,  category: "Income",       type: "income"  },
  { id: 2,  date: "2024-03-02", description: "Rent",            amount: -1200, category: "Housing",      type: "expense" },
  { id: 3,  date: "2024-03-03", description: "Grocery Store",   amount: -145,  category: "Food",         type: "expense" },
  { id: 4,  date: "2024-03-05", description: "Netflix",         amount: -15,   category: "Entertainment",type: "expense" },
  { id: 5,  date: "2024-03-06", description: "Freelance Work",  amount: 800,   category: "Income",       type: "income"  },
  { id: 6,  date: "2024-03-08", description: "Electricity Bill",amount: -90,   category: "Utilities",    type: "expense" },
  { id: 7,  date: "2024-03-10", description: "Restaurant",      amount: -65,   category: "Food",         type: "expense" },
  { id: 8,  date: "2024-03-12", description: "Gym Membership",  amount: -45,   category: "Health",       type: "expense" },
  { id: 9,  date: "2024-03-14", description: "Amazon Purchase", amount: -230,  category: "Shopping",     type: "expense" },
  { id: 10, date: "2024-03-15", description: "Dividend",        amount: 120,   category: "Income",       type: "income"  },
  { id: 11, date: "2024-03-17", description: "Coffee Shop",     amount: -22,   category: "Food",         type: "expense" },
  { id: 12, date: "2024-03-18", description: "Internet Bill",   amount: -60,   category: "Utilities",    type: "expense" },
  { id: 13, date: "2024-03-20", description: "Uber Rides",      amount: -38,   category: "Transport",    type: "expense" },
  { id: 14, date: "2024-03-22", description: "Pharmacy",        amount: -55,   category: "Health",       type: "expense" },
  { id: 15, date: "2024-03-25", description: "Online Course",   amount: -99,   category: "Education",    type: "expense" },
  { id: 16, date: "2024-03-26", description: "Spotify",         amount: -10,   category: "Entertainment",type: "expense" },
  { id: 17, date: "2024-03-28", description: "Clothes Store",   amount: -180,  category: "Shopping",     type: "expense" },
  { id: 18, date: "2024-03-30", description: "Bonus",           amount: 500,   category: "Income",       type: "income"  },
  { id: 19, date: "2024-02-01", description: "Salary",          amount: 5200,  category: "Income",       type: "income"  },
  { id: 20, date: "2024-02-03", description: "Rent",            amount: -1200, category: "Housing",      type: "expense" },
  { id: 21, date: "2024-02-07", description: "Grocery Store",   amount: -130,  category: "Food",         type: "expense" },
  { id: 22, date: "2024-02-10", description: "Restaurant",      amount: -80,   category: "Food",         type: "expense" },
  { id: 23, date: "2024-02-12", description: "Freelance Work",  amount: 600,   category: "Income",       type: "income"  },
  { id: 24, date: "2024-02-15", description: "Electricity Bill",amount: -85,   category: "Utilities",    type: "expense" },
  { id: 25, date: "2024-02-18", description: "Movie Tickets",   amount: -40,   category: "Entertainment",type: "expense" },
  { id: 26, date: "2024-02-20", description: "Amazon Purchase", amount: -195,  category: "Shopping",     type: "expense" },
  { id: 27, date: "2024-02-24", description: "Gym Membership",  amount: -45,   category: "Health",       type: "expense" },
  { id: 28, date: "2024-01-01", description: "Salary",          amount: 5200,  category: "Income",       type: "income"  },
  { id: 29, date: "2024-01-04", description: "Rent",            amount: -1200, category: "Housing",      type: "expense" },
  { id: 30, date: "2024-01-09", description: "Grocery Store",   amount: -160,  category: "Food",         type: "expense" },
  { id: 31, date: "2024-01-11", description: "Netflix",         amount: -15,   category: "Entertainment",type: "expense" },
  { id: 32, date: "2024-01-14", description: "Freelance Work",  amount: 1000,  category: "Income",       type: "income"  },
  { id: 33, date: "2024-01-17", description: "Electricity Bill",amount: -95,   category: "Utilities",    type: "expense" },
  { id: 34, date: "2024-01-22", description: "Clothes Store",   amount: -250,  category: "Shopping",     type: "expense" },
  { id: 35, date: "2024-01-27", description: "Gym Membership",  amount: -45,   category: "Health",       type: "expense" },
];

export const balanceTrend = [
  { month: "Oct", balance: 3200 },
  { month: "Nov", balance: 3800 },
  { month: "Dec", balance: 2900 },
  { month: "Jan", balance: 4100 },
  { month: "Feb", balance: 3600 },
  { month: "Mar", balance: 4620 },
];

export const CATEGORIES = [
  "All", "Income", "Housing", "Food", "Entertainment",
  "Utilities", "Health", "Shopping", "Transport", "Education"
];

export const CATEGORY_COLORS = {
  Housing:      "#f97316",
  Food:         "#10b981",
  Entertainment:"#8b5cf6",
  Utilities:    "#3b82f6",
  Health:       "#ec4899",
  Shopping:     "#f59e0b",
  Transport:    "#06b6d4",
  Education:    "#6366f1",
  Income:       "#22c55e",
};