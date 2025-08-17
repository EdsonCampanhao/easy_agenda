import Link from "next/link"
import {
    Plus,
    Calendar,
    Clock,
    Users,
    ArrowLeft,
    CalendarDays
} from 'lucide-react';

Link
export default function HeadServicesForm({ title, text , userId}) {
    return (<div className="flex items-center mb-6 pt-4">
        <button className="mr-3 p-2 hover:bg-sky-100 rounded-lg transition-colors">
            <Link href={`/management/${userId}`}><ArrowLeft className="h-5 w-5 text-gray-600" /></Link>
        </button>
        <div>
            <h1 className="text-xl font-bold text-gray-800">
                {title}
            </h1>
            <p className="text-gray-600 text-sm">
                {text}
            </p>
        </div>
    </div>)
}