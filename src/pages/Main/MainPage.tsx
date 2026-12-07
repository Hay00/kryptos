import { useCallback, useState } from 'react';

import { Frame, ItemButton } from '@/components';

import Modal from './Modal/Modal';

import { type Content, rawPageContents, ContentType } from '@/data';
import type { ModalContent } from './Modal/modal.interface';

const DEFAULT_MODAL_STATE: ModalContent = {
  id: 'none',
  type: 'none',
  kind: 'none',
  title: '',
  options: [],
  show: false,
};

export default function MainPage() {
  const [modal, setModal] = useState<ModalContent>(DEFAULT_MODAL_STATE);

  const handleOpen = useCallback((item: Content, type: ContentType) => {
    setModal({ ...item, type, show: true });
  }, []);

  const handleClose = useCallback(() => {
    setModal(DEFAULT_MODAL_STATE);
  }, []);

  return (
    <div className="bg-background">
      <div className="m-auto min-[512px]:max-w-92 lg:max-w-230 min-[2000px]:max-w-[1840px] max-[511px]:my-0 max-[511px]:mx-3">
        <ul>
          {rawPageContents.map((section) => (
            <li key={section.title}>
              <Frame title={section.title}>
                {section.content.map((item) => (
                  <ItemButton
                    key={item.id}
                    onClick={() => handleOpen(item, section.type)}
                  >
                    {item.title}
                  </ItemButton>
                ))}
              </Frame>
            </li>
          ))}
        </ul>
      </div>
      <Modal isOpen={modal.show} item={modal} onClose={handleClose} />
    </div>
  );
}
