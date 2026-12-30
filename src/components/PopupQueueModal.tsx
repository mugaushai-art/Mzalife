import React from 'react';
import type { QueuedPopupItem } from '../game/integrationSystems';
import { EventCardModal, type EventCardTheme } from './shared/EventCardModal';

interface PopupQueueModalProps {
  popup: QueuedPopupItem;
  onChoose: (choiceId: string) => void;
  onOk: () => void;
}

function getThemeForCategory(category: string): EventCardTheme {
  const low = category.toLowerCase();
  if (/danger|crime|arrest|attack|emerg|urgent|death/.test(low)) return 'danger';
  if (/family|dad|mom|mama|baba|parent|child|home/.test(low)) return 'family';
  if (/work|job|boss|career|office|school/.test(low)) return 'work';
  if (/money|tax|bank|cash|bill|finance/.test(low)) return 'money';
  if (/love|date|roman|partner|marriage/.test(low)) return 'romance';
  if (/music|studio|song/.test(low)) return 'music';
  return 'neutral';
}

/**
 * All queued popups (toast, info, choice) converted to the ONE locked EventCardModal template.
 * White cards, blue buttons, and Surprise me buttons completely deleted.
 */
export const PopupQueueModal: React.FC<PopupQueueModalProps> = ({
  popup,
  onChoose,
  onOk,
}) => {
  const theme = getThemeForCategory(popup.category ?? '');

  if (popup.type === 'toast') {
    return (
      <EventCardModal
        emoji={popup.emoji}
        category={(popup.category || 'UPDATE').toUpperCase()}
        title={popup.title}
        story={popup.body}
        theme={theme}
        onBackdropClick={onOk}
        onClose={onOk}
        choices={[{ id: '__ok__', label: 'OK' }]}
        onChoose={onOk}
      />
    );
  }

  if (popup.type === 'info') {
    return (
      <EventCardModal
        emoji={popup.emoji}
        category={(popup.category || 'LIFE · UPDATE').toUpperCase()}
        title={popup.title}
        story={popup.body}
        theme={theme}
        choices={[{ id: '__ok__', label: 'OK' }]}
        onChoose={onOk}
      />
    );
  }

  return (
    <EventCardModal
      emoji={popup.emoji}
      category={(popup.category || 'LIFE · EVENT').toUpperCase()}
      title={popup.title}
      story={popup.body}
      theme={theme}
      choices={(popup.choices ?? []).slice(0, 4).map((choice) => ({
        id: choice.id,
        label: choice.label,
      }))}
      onChoose={onChoose}
    />
  );
};
