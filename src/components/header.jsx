import React from 'react';
import Icon from './Icon'; 


function Header() {
  return (
    <div className="flex flex-col items-stretch">
      <div className="bg-green-700 flex w-full justify-between gap-5 pl-12 pr-11 py-6 max-md:max-w-full max-md:flex-wrap max-md:px-5">
        <form action="/" className="text-white text-8xl font-bold grow shrink basis-auto mt-3 max-md:text-4xl"><button>
          UniCal
          </button>
        </form>
        <button className="bg-green-900 self-stretch flex items-stretch justify-between gap-3.5 px-5 py-6 rounded-xl max-md:max-w-full max-md:flex-wrap hover:bg-green-800">
          <img
            loading="lazy"
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/7b45daf0-7734-4379-8820-e414915d75f4?"
            className="aspect-square object-contain object-center w-[47px] overflow-hidden shrink-0 max-w-full"
          />

          <div className="text-white text-4xl font-bold self-center whitespace-nowrap my-auto">
            Añadir Recordatorio
          </div>
        </button>
        <Icon />
      </div>
    </div>
  );
}

export default Header;
