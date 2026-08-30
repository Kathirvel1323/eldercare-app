import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  PhoneOff, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Video, 
  VideoOff, 
  Sparkles,
  HeartHandshake
} from 'lucide-react';

export function CallModal() {
  const { activeCallModal, setActiveCallModal, readAloud } = useApp();
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);
  const [isVideoActive, setIsVideoActive] = useState(true);
  const [callStatus, setCallStatus] = useState('Connecting...');

  useEffect(() => {
    if (!activeCallModal) {
      setCallDuration(0);
      setCallStatus('Connecting...');
      return;
    }

    const timer = setTimeout(() => {
      setCallStatus('Connected');
      readAloud(`Connected with ${activeCallModal.contact.name}`);
    }, 1500);

    const interval = setInterval(() => {
      setCallDuration(d => d + 1);
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [activeCallModal]);

  if (!activeCallModal) return null;

  const contact = activeCallModal.contact;
  const isVideo = activeCallModal.type === 'video';

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const endCall = () => {
    setActiveCallModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white border-2 border-elder-border rounded-3xl w-full max-w-md overflow-hidden shadow-xl flex flex-col text-center relative">
        
        {/* Top bar with status */}
        <div className="p-4 bg-gradient-to-b from-elder-cream/70 to-transparent">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-elder-teal text-white font-bold text-xs mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>{callStatus === 'Connected' ? `In Call • ${formatTime(callDuration)}` : 'Calling...'}</span>
          </div>

          <h3 className="text-xl font-black text-elder-text tracking-tight">
            {contact.name}
          </h3>
          <p className="text-sm font-bold text-elder-teal">
            {contact.relation}
          </p>
        </div>

        {/* Video / Avatar Area */}
        <div className="px-4 py-3 flex-1 flex flex-col items-center justify-center min-h-[180px]">
          {isVideo && isVideoActive ? (
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-elder-teal shadow-md bg-stone-900">
              <img 
                src={contact.avatar} 
                alt={contact.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg text-white text-[10px] font-bold flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-yellow-300" />
                <span>HD Video</span>
              </div>
              <div className="absolute top-2 right-2 w-16 h-20 rounded-xl overflow-hidden border border-white shadow-sm bg-stone-800">
                <img 
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80" 
                  alt="You" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : (
            <div>
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-elder-teal shadow-md mx-auto">
                <img 
                  src={contact.avatar} 
                  alt={contact.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2 flex items-center justify-center space-x-1 text-elder-muted font-medium text-xs">
                <HeartHandshake className="w-4 h-4 text-elder-coral" />
                <span>High Quality Audio Stream</span>
              </div>
            </div>
          )}
        </div>

        {/* Tactile controls */}
        <div className="p-4 bg-elder-cream/60 border-t border-elder-border">
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`py-2.5 px-2 rounded-xl flex flex-col items-center justify-center font-bold text-xs transition-all border ${
                isMuted 
                  ? 'bg-red-100 border-red-400 text-red-700' 
                  : 'bg-white border-elder-border text-elder-text'
              }`}
            >
              {isMuted ? <MicOff className="w-5 h-5 mb-0.5" /> : <Mic className="w-5 h-5 mb-0.5 text-elder-teal" />}
              <span>{isMuted ? 'Unmute' : 'Mute'}</span>
            </button>

            <button
              onClick={() => setIsSpeaker(!isSpeaker)}
              className={`py-2.5 px-2 rounded-xl flex flex-col items-center justify-center font-bold text-xs transition-all border ${
                isSpeaker 
                  ? 'bg-elder-teal-soft border-elder-teal text-elder-teal-dark' 
                  : 'bg-white border-elder-border text-elder-text'
              }`}
            >
              {isSpeaker ? <Volume2 className="w-5 h-5 mb-0.5 text-elder-teal" /> : <VolumeX className="w-5 h-5 mb-0.5 text-elder-muted" />}
              <span>{isSpeaker ? 'Speaker On' : 'Ear Piece'}</span>
            </button>

            <button
              onClick={() => setIsVideoActive(!isVideoActive)}
              className={`py-2.5 px-2 rounded-xl flex flex-col items-center justify-center font-bold text-xs transition-all border ${
                isVideoActive && isVideo 
                  ? 'bg-elder-teal-soft border-elder-teal text-elder-teal-dark' 
                  : 'bg-white border-elder-border text-elder-text'
              }`}
            >
              {isVideoActive && isVideo ? <Video className="w-5 h-5 mb-0.5 text-elder-teal" /> : <VideoOff className="w-5 h-5 mb-0.5 text-elder-muted" />}
              <span>{isVideoActive && isVideo ? 'Camera' : 'Off'}</span>
            </button>
          </div>

          <button
            onClick={endCall}
            className="w-full py-3 px-4 rounded-2xl bg-elder-emergency hover:bg-elder-emergency-dark active:scale-95 text-white font-black text-base shadow-sm flex items-center justify-center space-x-2 transition-all"
            aria-label="End Call"
          >
            <PhoneOff className="w-5 h-5 fill-white" />
            <span>END CALL</span>
          </button>
        </div>

      </div>
    </div>
  );
}
