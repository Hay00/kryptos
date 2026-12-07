import { Button } from '@/components';
import { BsArrowDown, BsArrowUp } from 'react-icons/bs';
import CipherModal from '../Cipher/Cipher';
import PasswordModal from '../Password/Password';

import type { ActionsProps } from './actions.interface';

export default function Actions({
  type,
  kind,
  options,
  doTransform,
  doPlaintext,
  doPassword,
}: Readonly<ActionsProps>) {
  const spacedButtons = `flex gap-2
  min-[376px]:max-[512px]:justify-between 
  max-[375px]:flex-col 
  max-[375px]:items-center
        max-[375px]:w-full`;

  switch (type) {
    case 'converter':
    case 'encoder':
      return (
        <div className={spacedButtons}>
          <Button onClick={() => doTransform}>
            Encode
            <BsArrowDown size={24} />
          </Button>
          <Button onClick={() => doPlaintext}>
            Decode
            <BsArrowUp size={24} />
          </Button>
        </div>
      );

    case 'hashing':
      return (
        <div className={spacedButtons}>
          <Button onClick={() => doTransform}>Create Hash</Button>
        </div>
      );

    case 'cipher':
      return (
        <CipherModal
          doTransform={() => doTransform}
          doPlaintext={() => doPlaintext}
        />
      );

    case 'misc':
      if (kind === 'password') {
        return (
          <PasswordModal doPassword={() => doPassword} options={options} />
        );
      }

      if (kind === 'oneWay') {
        return (
          <div className={spacedButtons}>
            <Button onClick={() => doTransform}>
              Transform
              <BsArrowDown size={24} />
            </Button>
          </div>
        );
      }

      break;

    default:
      return null;
  }
}
