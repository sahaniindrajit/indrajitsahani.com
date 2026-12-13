function parseDate(date: string) {
	return new Date(date.includes("T") ? date : `${date}T00:00:00`);
}

export function formatFullDate(date: string) {
	return parseDate(date).toLocaleString("en-us", {
		month: "long",
		day: "numeric",
		year: "numeric",
	});
}

export function formatRelativeDate(date: string, now: Date = new Date()) {
	const target = parseDate(date);
	const startOfDay = (d: Date) =>
		new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
	const days = Math.round((startOfDay(now) - startOfDay(target)) / 86_400_000);

	if (days <= 0) return "Today";
	if (days === 1) return "Yesterday";
	if (days < 30) return `${days}d ago`;

	let months =
		(now.getFullYear() - target.getFullYear()) * 12 +
		(now.getMonth() - target.getMonth());
	if (now.getDate() < target.getDate()) months -= 1;
	if (months < 12) return `${Math.max(months, 1)}mo ago`;
	return `${Math.floor(months / 12)}y ago`;
}

function formatDate(date: string) {
	return `${formatFullDate(date)} (${formatRelativeDate(date)})`;
}

export default formatDate;
