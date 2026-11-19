// Types constrain the values our forms and components can use.
export const statuses = ['New', 'In progress', 'Waiting', 'Resolved']as const;
export const priorities = ['High', 'Medium', 'Low']as const;
export const categories = ['Network', 'Access', 'Hardware', 'Software', 'Security']as const;
export const people = [
    'Corey Howarth',
    'Lena Ortiz',
    'Evan Park',
    'Priya Shah',
    'Marcus Chen',
    'Taylor Brooks',
    'Unassigned'
];
export type Status = typeof statuses[number];
export type Ticket = {
    id: string;
    title: string;
    description: string;
    category: typeof categories[number];
    priority: typeof priorities[number];
    status: Status;
    assignee: string;
    // The affected user needs help; the assignee is the technician helping them. ?
    // allows older saved tickets to work before a name has been added.
    affectedUser?: string;
    due: string;
    comments: number;
};
export const statusClass : Record < Status,
    string > = {
        New: 'new',
        'In progress': 'progress',
        Waiting: 'waiting',
        Resolved: 'resolved'
    };
const examples = [
    [
        '2048',
        'VPN access request',
        'Need remote VPN access to connect from my home network.',
        'Network',
        'High',
        'New',
        'Corey Howarth',
        4,
        3
    ],
    [
        '2051',
        'New employee setup',
        'Create accounts and access for our new employee starting Monday.',
        'Access',
        'Medium',
        'New',
        'Priya Shah',
        24,
        1
    ],
    [
        '2056',
        'Monitor replacement',
        'My monitor is flickering and needs to be replaced.',
        'Hardware',
        'Low',
        'New',
        'Marcus Chen',
        48,
        2
    ],
    [
        '2046',
        'Email sync issue',
        'Outlook is not syncing on my mobile device; emails are not updating.',
        'Software',
        'High',
        'In progress',
        'Lena Ortiz',
        3,
        4
    ],
    [
        '2047',
        'Shared drive access',
        'Need edit access to the Marketing shared drive for campaign files.',
        'Access',
        'Medium',
        'In progress',
        'Evan Park',
        6,
        2
    ],
    [
        '2050',
        'Laptop performance',
        'Company laptop is very slow, especially when opening large files.',
        'Hardware',
        'Low',
        'In progress',
        'Taylor Brooks',
        24,
        3
    ],
    [
        '2052',
        'Software approval',
        'Need approval to add a new Adobe Creative Cloud license.',
        'Software',
        'High',
        'Waiting',
        'Evan Park',
        5,
        1
    ],
    [
        '2053',
        'Vendor response',
        'Waiting on the vendor to confirm a replacement part and delivery date.',
        'Hardware',
        'Medium',
        'Waiting',
        'Marcus Chen',
        24,
        2
    ],
    [
        '2057',
        'Account verification',
        'Verify my account after a recent security prompt; access is limited.',
        'Access',
        'Low',
        'Waiting',
        'Priya Shah',
        48,
        1
    ],
    [
        '2044',
        'Password reset',
        'Need a password reset for my corporate account.',
        'Access',
        'Low',
        'Resolved',
        'Evan Park',
        1,
        1
    ],
    [
        '2055',
        'Printer connection',
        'Office printer is not connecting from my laptop.',
        'Hardware',
        'Medium',
        'Resolved',
        'Lena Ortiz',
        3,
        2
    ],
    [
        '2049',
        'MFA enrollment',
        'Help with enrolling in multi-factor authentication for my account.',
        'Security',
        'Low',
        'Resolved',
        'Taylor Brooks',
        6,
        1
    ]
]as const;
export function sampleTickets() : Ticket[] {
    return examples.map(([
        id,
        title,
        description,
        category,
        priority,
        status,
        assignee,
        hours,
        comments
    ]) => ({
        id: 'IT-' + id,
        title,
        description,
        category,
        priority,
        status,
        assignee,
        due: new Date(Date.now() + hours * 3600000).toISOString(),
        comments
    }));
}
// Validate imported and browser-stored data before trusting its shape.
export function isTicket(value : unknown) : value is Ticket {
    if (!value || typeof value !== 'object')
        return false;
    const t = value as Record < string,
        unknown >;
    return ['id', 'title', 'description', 'assignee', 'due'].every(k => typeof t[k] === 'string') && (t.affectedUser === undefined || (typeof t.affectedUser === 'string' && t.affectedUser.length <= 100)) && !!String(t.title).trim() && !!String(t.id).trim() && statuses.includes(t.status as Status) && priorities.includes(t.priority as Ticket['priority']) && categories.includes(t.category as Ticket['category']) && Number.isFinite(Date.parse(String(t.due))) && typeof t.comments === 'number' && Number.isInteger(t.comments) && t.comments >= 0;
}
export const storageKey = 'waypoint-tickets-v1';
export function loadTickets() : Ticket[] {
    try {
        const saved : unknown = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (Array.isArray(saved) && saved.every(isTicket) && new Set(saved.map(t => t.id)).size === saved.length)
            return saved;
        }
    catch {/* Missing or invalid browser data falls back to fictional examples. */
    }
    return sampleTickets();
}
export function deadline(ticket : Ticket) {
    if (ticket.status === 'Resolved')
        return 'Resolved';
    const hours = Math.ceil((Date.parse(ticket.due) - Date.now()) / 3600000);
    if (hours <= 0)
        return 'Overdue';
    return hours > 24
        ? 'Due in ' + Math.ceil(hours / 24) + 'd'
        : 'Due in ' + hours + 'h';
}
