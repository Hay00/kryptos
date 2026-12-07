import { useState } from 'react';

import { Button, Input } from '@/components';
import { BsArrowDown, BsArrowUp } from 'react-icons/bs';

import type { AESBlockType } from '@/libs/ciphers/aes/aes.interface';
import type { BaseActionsProps } from '../Actions/actions.interface';

const inputContainerClasses = [
  'flex',
  'my-2',
  'min-[513px]:items-center min-[513px]:flex-row',
  'max-[512px]:flex-col',
].join(' ');

export default function CipherModal({
  doTransform,
  doPlaintext,
}: Readonly<BaseActionsProps>) {
  const [secretKey, setSecretKey] = useState('');
  const [blockType, setBlockType] = useState<AESBlockType>('GCM');

  return (
    <>
      <div className={inputContainerClasses}>
        <label
          htmlFor="encryption-select"
          className="text-white min-[513px]:mr-2 max-[512px]:mb-2"
        >
          Select Mode:
        </label>
        <select
          id="encryption-select"
          className="text-white bg-[#484848] text-base p-1.5 rounded"
          value={blockType}
          onChange={(e) => setBlockType(e.target.value as AESBlockType)}
        >
          <option value="GCM">GCM (Galois Counter Mode)</option>
          <option value="CBC">CBC (Cipher Block Chaining)</option>
          <option value="CTR">CTR (Counter Mode)</option>
        </select>
      </div>

      <div className={inputContainerClasses}>
        <Input
          label="Secret Key:"
          type="text"
          size="large"
          value={secretKey}
          onChange={(e) => setSecretKey(e.target.value)}
        />
      </div>

      <div
        className="flex justify-start gap-2
      min-[376px]:max-[512px]:justify-between
      max-[375px]:flex-col max-[375px]:items-center max-[375px]:w-full"
      >
        <Button onClick={() => doTransform(blockType, secretKey)}>
          Encrypt
          <BsArrowDown size={24} />
        </Button>
        <Button onClick={() => doPlaintext(blockType, secretKey)}>
          Decrypt
          <BsArrowUp size={24} />
        </Button>
      </div>
    </>
  );
}
