

import BatchCreationForm from '../batch/batchCreationForm';
import UniqueCreationForm from '../uniqueCreationForm/uniqueCreationForm';
import Link from 'next/link';
import HeadServicesForm from '../../headServicesForm/headServicesForm';
import FormSwitch from '../formSwitch/formSwitch';


export default async function ServiceGenerationPage({ params }) {

    const { id }= await params;

    async function getTypesOfServices() {
        const res = await fetch(`http://localhost:3000/managements/getTypesOfServices?providerId=${id}`);
        const json = await res.json();
        return json
    }

    const typesOfServices = await getTypesOfServices()

    return (
        <div className="min-h-screen bg-sky-50 p-4">
            <FormSwitch id={id} typesOfServices={typesOfServices} />
        </div>
    )
}
