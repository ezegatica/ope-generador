'use client';

import React from 'react';
import Image from 'next/image';

export default function Generator() {
  const handlePaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();
    const plainText = event.clipboardData.getData('text/plain');
    if (!plainText) {
      return;
    }

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      return;
    }

    const range = selection.getRangeAt(0);
    range.deleteContents();
    const textNode = document.createTextNode(plainText);
    range.insertNode(textNode);
    range.setStartAfter(textNode);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  return (
    <div className="generator max-w-xl mx-auto">
      <div className="flex justify-center items-center pt-5 mb-8">
        <a
          href="https://github.com/ezegatica/ope-generador"
          rel="noopener noreferrer"
        >
          <Image src="/bg.svg" width={125} height={125} alt="" />
        </a>
      </div>
      <p className="text-center uppercase font-semibold text-xl mb-10">
        Comunicado de Prensa
      </p>
      <div
        className="text-lg"
        contentEditable
        suppressContentEditableWarning
        onPaste={handlePaste}
      >
        <p>
          Ciudad de Buenos Aires, 23 de noviembre de 2023.- El Presidente
          Electo, Javier Milei, encabezó esta mañana una reunión con sus equipos
          técnicos. <br />
          Lo acompañaron Nicolás Posse, Diana Mondino, Guillermo Francos y
          Karina Milei. <br /> <br />
          CLICKEA PARA EDITAR
          <br /> <br />
          Por otro lado, el Presidente electo recibió anoche el llamado del ex
          Presidente de los Estados Unidos, Donald Trump, quien lo felicitó y
          señaló que el triunfo por amplia diferencia en la elección del domingo
          pasado tuvo gran impacto a nivel mundial. <br /> <br />
          Asimismo, el ex Presidente Trump anticipó que viajará a la Ciudad de
          Buenos Aires para reunirse con él.
        </p>
      </div>
    </div>
  );
}
