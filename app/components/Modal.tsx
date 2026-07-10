"use client"
import { useState,useEffect, ReactNode } from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    width?: string; 

}

export default function Modal({ isOpen, onClose, title, children, width = 'max-w-5xl' }: ModalProps) {
    useEffect(()=>{
        if(!isOpen) return;
        const handleKeyDown = (e:KeyboardEvent) => {
            if(e.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open

        return ()=>{
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'auto'; // Restore scrolling when modal is closed    
        };
    },[isOpen, onClose]);

    if(!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        onClick={onClose}
        >
            <div className={`relative w-full ${width} rounded-xl bg-black/80 shadow-2xl`}
            onClick={(e)=>e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b px-6 py-4">
                    <h2 className='text-lg font-semibold text-white'>{title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                {/* Body */}
                <div className="max-h-[80vh] overflow-auto p-6">
                    {children}
                </div>
            </div>

        </div>
    )

}