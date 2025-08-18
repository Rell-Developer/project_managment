import React from 'react';
import { MemberT } from '../types';

type MemberPropsT = {
    member: MemberT
}

const MemberCard = ({ member }: MemberPropsT) => {
    return (
        <div className="col-span-12 lg:col-span-6 border shadow rounded-lg p-3 grid grid-cols-12 items-center">
            <div className="col-span-3 md:col-span-2 lg:col-span-3 flex justify-center items-center">
                <div key={member.id} className="bg-blue-500 rounded-full w-16 h-16 lg:w-20 lg:h-20 text-center items-center flex justify-center font-normal uppercase">
                    { member.first_name[0]}
                </div>
            </div>
            <div className="col-span-9 text-sm">
                <div className="flex space-x-1">
                    <span className="font-bold">Primer nombre:</span>
                    <span>{ member.first_name }</span>
                </div>
                <div className="flex space-x-1">
                    <span className="font-bold">Apellido:</span>
                    <span>{ member.last_name}</span>
                </div>
                <div className="flex space-x-1">
                    <span className="font-bold">Email:</span>
                    <span>{ member.email }</span>
                </div>
                <div className="flex space-x-1">
                    <span className="font-bold">Genero:</span>
                    <span>{ member.gender }</span>
                </div>
                <div className="flex space-x-1">
                    <span className="font-bold">Cargo:</span>
                    <span>{ member.position }</span>
                </div>
            </div>
        </div>
    )
}

export default MemberCard;