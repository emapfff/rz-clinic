import React from 'react';

export interface Prop {
    "link": string,
    "name": string
}

const DownloadPdfButton: React.FC<Prop> = ({link, name}) => {
  const pdfUrl = link; // Указывает на файл в папке public

  return (
    <button onClick={() => handleDownload(pdfUrl, name)}>
        {name}
    </button>
  );
};

const handleDownload = (url: string, name: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = name; // Желаемое имя файла для скачивания
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default DownloadPdfButton;