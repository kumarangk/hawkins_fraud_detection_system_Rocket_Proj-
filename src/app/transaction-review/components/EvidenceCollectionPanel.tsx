'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Evidence {
  id: string;
  type: 'note' | 'screenshot' | 'document';
  content: string;
  timestamp: string;
  author: string;
}

interface EvidenceCollectionPanelProps {
  transactionId: string;
  existingEvidence: Evidence[];
}

const EvidenceCollectionPanel = ({ transactionId, existingEvidence }: EvidenceCollectionPanelProps) => {
  const [evidence, setEvidence] = useState<Evidence[]>(existingEvidence);
  const [newNote, setNewNote] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddNote = () => {
    if (!newNote.trim()) return;

    const newEvidence: Evidence = {
      id: `ev-${Date.now()}`,
      type: 'note',
      content: newNote,
      timestamp: new Date().toLocaleString('en-US', { 
        month: '2-digit', 
        day: '2-digit', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      author: 'Current Analyst',
    };

    setEvidence([newEvidence, ...evidence]);
    setNewNote('');
    setShowAddForm(false);
  };

  const getEvidenceIcon = (type: string) => {
    switch (type) {
      case 'note':
        return 'DocumentTextIcon';
      case 'screenshot':
        return 'PhotoIcon';
      case 'document':
        return 'PaperClipIcon';
      default:
        return 'DocumentIcon';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">Evidence Collection</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-smooth"
        >
          <Icon name="PlusIcon" size={18} variant="solid" />
          <span>Add Evidence</span>
        </button>
      </div>

      {showAddForm && (
        <div className="mb-6 p-4 border border-border rounded-lg bg-muted/50">
          <label htmlFor="newNote" className="text-sm font-medium text-text-primary mb-2 block">
            Add Investigation Note
          </label>
          <textarea
            id="newNote"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Document your findings, observations, or additional context..."
            className="w-full h-32 px-4 py-3 border border-input rounded-md text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring resize-none mb-3"
          />
          <div className="flex items-center gap-2">
            <button
              onClick={handleAddNote}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-smooth"
            >
              Save Note
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewNote('');
              }}
              className="px-4 py-2 border border-border rounded-md text-sm font-medium text-text-primary hover:bg-muted transition-smooth"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {evidence.map((item) => (
          <div key={item.id} className="p-4 border border-border rounded-lg">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={getEvidenceIcon(item.type) as any} size={20} className="text-primary" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary capitalize">{item.type}</span>
                  <span className="text-xs text-text-secondary">{item.timestamp}</span>
                </div>

                <p className="text-sm text-text-primary mb-2">{item.content}</p>

                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Icon name="UserIcon" size={14} />
                  <span>{item.author}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {evidence.length === 0 && (
        <div className="text-center py-8">
          <Icon name="FolderOpenIcon" size={48} className="text-text-secondary mx-auto mb-3" />
          <p className="text-sm text-text-secondary">No evidence collected yet</p>
        </div>
      )}
    </div>
  );
};

export default EvidenceCollectionPanel;