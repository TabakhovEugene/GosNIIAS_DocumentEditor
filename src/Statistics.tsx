// import { useEffect, useState } from 'react';
import type { Fragment } from './types';
import './Statistics.css';

interface propFragments {
  fragments: Fragment[];
}

const Statistics: React.FC<propFragments> = ({ fragments }) => {

  const getCountSymbolsAndWords = () => {
    let countSyms = 0;
    let countWords = 0;

    fragments.forEach(fragment => {
      if (fragment.type === 'image') {
        if (fragment.description) {
          countSyms += fragment.description.length;
          countWords += fragment.description.split(' ').length;
        }
      }
      else if (fragment.type === 'table') {
        const tableContent = JSON.parse(fragment.content);

        tableContent.headers.forEach((header: string) => {
          countSyms += header.length;
          countWords += header.split(' ').length;
        });
        tableContent.rows.forEach((row: string[]) => 
          row.forEach(col => {
            countSyms += col.length;
            countWords += col.split(' ').length;
          })
        );
      }
      else {
        countSyms += fragment.content.length;
        countWords += fragment.content.split(' ').length;
      }
    });

    return { countSyms: countSyms, countWords: countWords };
  };

  const getCountContentTypes = () => {
    const stats: Record<string, number> = {
      heading: 0,
      paragraph: 0,
      image: 0,
      table: 0
    };

    fragments.forEach(fragment => {
      stats[fragment.type] += 1;
    });

    return { headers: stats.heading, paragraphs: stats.paragraph, images: stats.image, tables: stats.table };
  };

  const countSymbolsAndWords = getCountSymbolsAndWords();
  const countContentTypes = getCountContentTypes();

  const getReadTime = () => {
    return Math.ceil(countSymbolsAndWords.countWords / 200);
  };

  return (
    <div className='statistics'>
      <div className='stats'>
        <h3>Статистика</h3>
        <p>Символы: {countSymbolsAndWords.countSyms}</p>
        <p>Слова: {countSymbolsAndWords.countWords}</p>
        <p>Время чтения: {getReadTime()} мин</p>
      </div>
      <div className='doc-contains'>
        <h3>Элементы</h3>
        <p>Заголовки: {countContentTypes.headers}</p>
        <p>Абзацы: {countContentTypes.paragraphs}</p>
        <p>Картинки: {countContentTypes.images}</p>
        <p>Таблицы: {countContentTypes.tables}</p>
      </div>
    </div>
  );
};

export default Statistics;