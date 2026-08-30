import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, X, Plus } from 'lucide-react';

export function AddFamilyModal() {
  const { addFamilyModalOpen, setAddFamilyModalOpen, addFamilyMember } = useApp();

  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Daughter');
  const [phone, setPhone] = useState('+91 ');
  const [location, setLocation] = useState('Bangalore');

  if (!addFamilyModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const avatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80'
    ];
    const avatar = avatars[Math.floor(Math.random() * avatars.length)];

    addFamilyMember({
      name: name.trim(),
      relation,
      phone,
      location,
      avatar,
      isPrimaryCaregiver: relation === 'Daughter' || relation === 'Son' || relation === 'Caregiver',
      lastCheckin: 'Just added'
    });

    setName('');
    setPhone('+91 ');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-elder-border rounded-3xl w-full max-w-md overflow-hidden shadow-xl my-4">
        
        {/* Header */}
        <div className="p-4 bg-elder-coral text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight">Add Family Contact</h3>
              <p className="text-[11px] text-amber-100 font-medium">Keep your loved ones in 1-tap reach</p>
            </div>
          </div>

          <button
            onClick={() => setAddFamilyModalOpen(false)}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3">
          
          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              Contact Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Priya, Rajesh"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-coral bg-elder-bg text-elder-text"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              Relationship
            </label>
            <select
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-coral bg-elder-bg text-elder-text"
            >
              <option value="Daughter">Daughter</option>
              <option value="Son">Son</option>
              <option value="Granddaughter">Granddaughter</option>
              <option value="Grandson">Grandson</option>
              <option value="Caregiver">Caregiver / Nurse</option>
              <option value="Doctor">Doctor / Specialist</option>
              <option value="Neighbor">Neighbor</option>
              <option value="Friend">Friend</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="+91 98765 00000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-coral bg-elder-bg text-elder-text"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              City / Location
            </label>
            <input
              type="text"
              placeholder="e.g. Indiranagar, Bangalore"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-coral bg-elder-bg text-elder-text"
            />
          </div>

          <div className="pt-1 flex space-x-2">
            <button
              type="button"
              onClick={() => setAddFamilyModalOpen(false)}
              className="w-1/3 py-2.5 px-3 rounded-xl border border-elder-border font-bold text-xs text-elder-text hover:bg-elder-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-2/3 py-2.5 px-4 rounded-xl bg-elder-coral hover:bg-elder-coral-dark text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Family</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
