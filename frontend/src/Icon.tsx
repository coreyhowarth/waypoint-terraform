// Small inline SVG icons avoid an extra dependency and inherit the text color.
const paths : Record < string,
    string > = {
        home: 'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9',
        ticket: 'm4 13 9-9 3 3a3 3 0 0 0 4 4l1 1-9 9-3-3a3 3 0 0 0-4-4Z',
        box: 'm12 3 9 5v9l-9 5-9-5V8Zm0 0v0M3 8l9 5 9-5m-9 5v9',
        book: 'M12 5C8 2 4 3 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-3-1-6-2-10 1Zm0 0v15',
        chart: 'M4 20V12h4v8m3 0V7h4v13m3 0V3h4v17',
        search: 'M21 21l-6-6M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
        plus: 'M12 4v16M4 12h16',
        list: 'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1',
        board: 'M3 4h7v16H3Zm11 0h7v16h-7Z',
        calendar: 'M4 5h16v16H4ZM8 2v6m8-6v6M4 10h16',
        trend: 'm3 17 6-7 5 4 7-10m-7 0h7v7',
        users: 'M16 21v-3c0-4-12-4-12 0v3m16 0v-3c0-2-2-3-3-3M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0m3' +
                '-3c4 0 4 6 0 6',
        comment: 'M21 11c0 5-5 9-11 7l-6 2 1-5C0 6 10 1 17 5c3 1 4 3 4 6Z',
        download: 'M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6',
        bell: 'M5 16h14l-2-4V8a5 5 0 0 0-10 0v4Zm5 4h4',
        settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2' +
                '-5 3-1Z',
        help: 'M9 9a3 3 0 1 1 4 3l-1 2m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
        close: 'm6 6 12 12M6 18 18 6'
    };
export function Icon({
    name,
    size = 20
} : {
    name: string;
    size?: number
}) {
    return <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"><path d={paths[name] || paths.ticket}/></svg>;
}
