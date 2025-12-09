type ClassValue = string | number | boolean | null | undefined | ClassValue[] | { [key: string]: any }

export function cn(...inputs: ClassValue[]): string {
    return inputs
        .flatMap((input) => {
            if (typeof input === 'string') return input
            if (typeof input === 'object' && input !== null) {
                if (Array.isArray(input)) return cn(...input)
                return Object.entries(input)
                    .filter(([_, value]) => value)
                    .map(([key]) => key)
                    .join(' ')
            }
            return ''
        })
        .filter(Boolean)
        .join(' ')
        .split(' ')
        .filter((value, index, self) => self.indexOf(value) === index)
        .join(' ')
}

export function formatDate(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })
}

export function formatDateTime(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}

export function formatTime(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
    })
}
