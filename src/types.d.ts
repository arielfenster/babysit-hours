export type MonthData = {
	wage: number;
	days: WorkingDay[];
	totalHours: number;
	expenses: Expense[];
};

export type WorkingDay = {
	day: string;
	date: string;
	startTime: TimeString;
	endTime: TimeString;
	hours: number;
};

export type Expense = {
	description: string;
	date: string;
	cost: number;
};

export type TimeString = `${string}:${string}`;
