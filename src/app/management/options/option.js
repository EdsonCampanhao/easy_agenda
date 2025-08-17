import {
    Plus,
    Edit3,
    Calendar,
    DollarSign,
    Users
} from 'lucide-react';

export default function Option({ title, description, icon }) {
    const Icon = getIconComponent(icon)
    return (
        <button
            className="w-full bg-white rounded-xl shadow-sm border border-sky-100 p-6 hover:shadow-md hover:border-sky-200 hover:bg-sky-50 transition-all duration-200 active:scale-95"
        >
            <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center">
                        <Icon className="h-6 w-6 text-sky-600" />
                    </div>
                </div>
                <div className="flex-1 text-left">
                    <h3 className="font-semibold text-gray-800 text-lg">
                        {title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                        {description}
                    </p>
                </div>
                <div className="flex-shrink-0">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            </div>
        </button>
    );
}

function getIconComponent(name) {

    switch (name) {
        case "Plus":
            return Plus;
        case "Edit3":
            return Edit3;
        case "Calendar":
            return Calendar;
        case "DollarSign":
            return DollarSign;
        case "Users":
            return Users;
    }

}