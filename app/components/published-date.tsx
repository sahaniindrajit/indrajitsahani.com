"use client";

import { useEffect, useState } from "react";
import { formatFullDate, formatRelativeDate } from "../utils/formatDate";

// Blog pages are statically generated, so a relative date computed on the
// server would freeze at build time (e.g. "Today" forever). Compute it in the
// browser instead; the full date is rendered on the server for SEO/no-JS.
export default function PublishedDate({ date }: { date: string }) {
	const [relative, setRelative] = useState<string | null>(null);

	useEffect(() => {
		setRelative(formatRelativeDate(date));
	}, [date]);

	return (
		<time dateTime={date}>
			{formatFullDate(date)}
			{relative ? ` (${relative})` : null}
		</time>
	);
}
