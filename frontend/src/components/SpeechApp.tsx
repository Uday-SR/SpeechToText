import React, { useState, useEffect } from 'react';
import { Button } from './Buttons';

const SpeechApp: React.FC = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');

    const SpeechRecognition = 
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    const recognition = SpeechRecognition ? new SpeechRecognition() : null;

    useEffect(() => {
        if (!recognition) return;

        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let interimTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                interimTranscript += event.results[i][0].transcript;
            }
            setTranscript(interimTranscript);
        };

        recognition.onerror = (event: any) => {
            console.error("Speech recognition error", event.error);
        };

    }, [recognition]);

    const startListening = () => {
        if (recognition && !isListening) {
            recognition.start();
            setIsListening(true);
        }
    };

    const stopListening = () => {
        if (recognition && isListening) {
            recognition.stop();
            setIsListening(false);
        }
    };

    if (!recognition) {
        return <div>Your browser does not support Speech Recognition.</div>;
    }

    return (
        <div className='justify-items-center'>

            <div className='bg-red w-300 border-3 border-gray-500  h-200 mt-20 mb-10'>
                <div className='mx-3 text-3xl font-mono'>TRANSCRIPTION:</div> 
                    <div className='mx-3 my-2 font-serif italic text-blue-300 text-4xl mt-10'>{transcript}</div>
            </div>

            <div className='flex gap-1'>
                <Button variant='primary' size='lg' text='START' onClick={startListening} disabled={isListening}/>
                <Button variant='secondary' size='lg' text='STOP' onClick={stopListening} disabled={!isListening}/>
            </div>

            <div className='text-gray-500'>
                <p>{isListening ? "Listening..." : "Not listening"}</p>
            </div>

        </div>
    );
};

export default SpeechApp;
