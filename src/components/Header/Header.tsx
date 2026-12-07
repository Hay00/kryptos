import logoImage from '@/assets/logo-512.png';

export default function Header() {
  return (
    <div className="flex justify-center items-center flex-col py-5 bg-[#333]">
      <img className="p-8 rounded-full w-48" src={logoImage} alt="Site Logo" />
      <p className="text-3xl text-white">Kryptos</p>
      <p className="px-4 pt-3 text-xl text-[#cccccc]">
        Encrypt and Decrypt text using various tools
      </p>
    </div>
  );
}
