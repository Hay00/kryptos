import { useCallback } from 'react';

import ReactModal from 'react-modal';

import { Button, TextArea } from '@/components';
import { useTextTransform } from '@/hooks/useTextTransform';

import Actions from './Actions/Actions';

import type { ModalProps } from './modal.interface';

const contentClassName = [
  'flex flex-col',
  'h-auto',
  'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  'w-4/5',
  'min-[512px]:w-[512px]',
  'lg:w-[960px]',
].join(' ');

ReactModal.setAppElement('#root');

export default function Modal({ isOpen, item, onClose }: Readonly<ModalProps>) {
  const { id, type, kind, title, options } = item;
  const inputRequired = kind !== 'password';

  const {
    plaintext,
    transformedText,
    setPlaintext,
    setTransformedText,
    clearTextValues,
    doPlaintext,
    doTransform,
    doPassword,
  } = useTextTransform(id, type);

  const handleClose = useCallback(() => {
    clearTextValues();
    onClose();
  }, [clearTextValues, onClose]);

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={handleClose}
      className={contentClassName}
      style={{
        overlay: { backgroundColor: '#00000088' },
        content: {
          position: 'fixed',
          background: '#212121',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '4px',
          padding: '16px',
        },
      }}
    >
      <h1 className="text-4xl my-3 mx-auto text-white">{title}</h1>
      {inputRequired && (
        <TextArea
          title="Plain Text"
          value={plaintext}
          onChange={(e) => setPlaintext(e.target.value)}
        />
      )}

      <Actions
        type={type}
        kind={kind}
        options={options}
        doTransform={doTransform}
        doPlaintext={doPlaintext}
        doPassword={doPassword}
      />

      <TextArea
        title="Transformed Text"
        value={transformedText}
        onChange={(e) => setTransformedText(e.target.value)}
      />

      <div className="flex justify-end sm-justify-stretch">
        <Button variant="cancel" onClick={handleClose}>
          Close
        </Button>
      </div>
    </ReactModal>
  );
}
