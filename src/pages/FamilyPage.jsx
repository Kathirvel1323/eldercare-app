import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Phone, 
  Video, 
  MessageSquare, 
  Plus, 
  Volume2, 
  Heart, 
  Sparkles, 
  Play, 
  Camera, 
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';

export function FamilyPage() {
  const { 
    familyMembers, 
    familyFeed, 
    markFeedListened, 
    setActiveCallModal, 
    setAddFamilyModalOpen, 
    showToast, 
    readAloud 
  } = useApp();

  const [activeTab, setActiveTab] = useState('contacts'); // 'contacts' | 'feed'

  const handleStartCall = (member, type = 'audio') => {
    setActiveCallModal({
      isOpen: true,
      type,
      contact: member
    });
  };

  const handlePlayVoice = (item) => {
    markFeedListened(item.id);
    readAloud(`${item.sender} says: ${item.text}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 animate-fade-in pb-28 md:pb-16">
      
      {/* 1. TOP HEADER & ADD FAMILY */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 text-sm font-extrabold text-elder-coral">
            <Users className="w-5 h-5" />
            <span>Family & Caregiver Circle</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-elder-text tracking-tight">
            My Family
          </h1>
          <p className="text-lg text-elder-muted font-medium">
            Stay close with 1-tap phone calls, video calls, and voice messages.
          </p>
        </div>

        <button
          onClick={() => setAddFamilyModalOpen(true)}
          className="self-start md:self-center px-6 py-4 rounded-3xl bg-elder-coral hover:bg-elder-coral-dark text-white font-black text-lg shadow-warm flex items-center space-x-2.5 active:scale-95 transition-all"
        >
          <Plus className="w-6 h-6 stroke-[3]" />
          <span>+ Add Family Contact</span>
        </button>
      </div>

      {/* 2. TAB SWITCHER */}
      <div className="flex space-x-3">
        <button
          onClick={() => setActiveTab('contacts')}
          className={`px-6 py-4 rounded-2xl font-black text-base flex items-center space-x-2 border-2 transition-all ${
            activeTab === 'contacts'
              ? 'bg-elder-coral text-white border-elder-coral shadow-md'
              : 'bg-white border-elder-border text-elder-text hover:bg-elder-cream'
          }`}
        >
          <Phone className="w-5 h-5" />
          <span>1-Tap Speed Dials</span>
        </button>

        <button
          onClick={() => setActiveTab('feed')}
          className={`px-6 py-4 rounded-2xl font-black text-base flex items-center space-x-2 border-2 transition-all ${
            activeTab === 'feed'
              ? 'bg-elder-coral text-white border-elder-coral shadow-md'
              : 'bg-white border-elder-border text-elder-text hover:bg-elder-cream'
          }`}
        >
          <Camera className="w-5 h-5" />
          <span>Family Photo Board & Audio ({familyFeed.length})</span>
        </button>
      </div>

      {/* 3. CONTACTS GRID */}
      {activeTab === 'contacts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {familyMembers.map((member) => (
            <div
              key={member.id}
              className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-elder-border hover:border-elder-coral transition-all shadow-soft flex flex-col justify-between space-y-6"
            >
              
              {/* Profile Top */}
              <div className="flex items-start space-x-5">
                <div className="relative">
                  <img 
                    src={member.avatar} 
                    alt={member.name} 
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover border-4 border-elder-coral/30 shadow-md"
                  />
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white shadow-sm flex items-center justify-center text-[10px] text-white font-bold" title="Connected">
                    ✓
                  </span>
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-2xl sm:text-3xl font-black text-elder-text">
                      {member.name}
                    </h3>
                  </div>

                  <p className="text-lg font-black text-elder-coral">
                    {member.relation}
                  </p>

                  <p className="text-xs sm:text-sm font-semibold text-elder-muted">
                    📍 {member.location} • {member.status}
                  </p>
                </div>
              </div>

              {/* Large Action Buttons (Call, Video, Voice Note) */}
              <div className="pt-2 grid grid-cols-3 gap-3">
                
                {/* 1. Phone Call */}
                <button
                  onClick={() => handleStartCall(member, 'audio')}
                  className="py-4 px-2 rounded-2xl bg-elder-teal hover:bg-elder-teal-dark text-white font-black text-sm sm:text-base flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 shadow-sm active:scale-95 transition-all"
                >
                  <Phone className="w-5 h-5 fill-white" />
                  <span>Call</span>
                </button>

                {/* 2. Video Call */}
                <button
                  onClick={() => handleStartCall(member, 'video')}
                  className="py-4 px-2 rounded-2xl bg-elder-blue hover:bg-blue-700 text-white font-black text-sm sm:text-base flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 shadow-sm active:scale-95 transition-all"
                >
                  <Video className="w-5 h-5 fill-white" />
                  <span>Video</span>
                </button>

                {/* 3. Send Voice / Message */}
                <button
                  onClick={() => {
                    showToast(`Voice Note sent to ${member.name} 🎙️`, 'Your family will listen shortly.');
                    readAloud(`Message sent to ${member.name}.`);
                  }}
                  className="py-4 px-2 rounded-2xl bg-elder-cream hover:bg-elder-sand border-2 border-elder-border text-elder-text font-black text-sm sm:text-base flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-1.5 active:scale-95 transition-all"
                >
                  <MessageSquare className="w-5 h-5 text-elder-coral" />
                  <span>Voice Msg</span>
                </button>

              </div>

            </div>
          ))}
        </div>
      )}

      {/* 4. FAMILY NOTICEBOARD WITH PHOTOS & AUDIO MESSAGES */}
      {activeTab === 'feed' && (
        <div className="space-y-6">
          {familyFeed.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-elder-border hover:border-elder-coral shadow-soft space-y-4"
            >
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-elder-border pb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-elder-coral text-white flex items-center justify-center font-black text-lg shadow-sm">
                    {item.sender[0]}
                  </div>
                  <div>
                    <h4 className="font-black text-elder-text text-xl">
                      {item.sender} ({item.relation})
                    </h4>
                    <span className="text-xs font-bold text-elder-muted">{item.time}</span>
                  </div>
                </div>

                <span className="text-xs font-black uppercase tracking-wider bg-elder-coral-soft text-elder-coral-dark px-3 py-1 rounded-full border border-elder-coral/20">
                  {item.type === 'voice' ? '🎙️ Voice Note' : '🖼️ Family Photo'}
                </span>
              </div>

              {/* Body */}
              {item.type === 'voice' ? (
                <div className="bg-elder-coral-soft/60 border border-elder-coral/30 rounded-3xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handlePlayVoice(item)}
                      className="px-6 py-3.5 rounded-2xl bg-elder-coral hover:bg-elder-coral-dark text-white font-black text-base flex items-center space-x-2.5 shadow-warm active:scale-95 transition-all"
                    >
                      <Play className="w-5 h-5 fill-white" />
                      <span>Play Voice Message ({item.duration})</span>
                    </button>

                    <button
                      onClick={() => readAloud(item.text)}
                      className="p-2.5 rounded-xl bg-white text-elder-coral hover:bg-stone-100 shadow-sm"
                      title="Read transcription"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-base sm:text-lg text-elder-text font-semibold italic bg-white/80 p-4 rounded-2xl border border-elder-border">
                    "{item.text}"
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="max-w-xl rounded-3xl overflow-hidden border-2 border-elder-border shadow-md">
                    <img 
                      src={item.imageUrl} 
                      alt="Shared by family" 
                      className="w-full h-80 object-cover hover:scale-102 transition-transform"
                    />
                  </div>
                  <p className="text-lg text-elder-text font-bold">
                    {item.text}
                  </p>
                  <button
                    onClick={() => readAloud(item.text)}
                    className="inline-flex items-center space-x-2 text-sm font-extrabold text-elder-coral hover:underline"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Read caption aloud</span>
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
