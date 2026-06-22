import { useState } from 'react';
import './App.css';
import psql from './assets/psql.png';

import { FragmentsContext } from './FragmentsContext';

import type { Fragment } from './types';
import Navigation from './Navigation';
import Block from './Block';
import Statistics from './Statistics';

const mockData: Fragment[] = [
  {
    id: 1,
    content: 'Система управления базами данных PostgreSQL',
    type: 'heading',
    relatedIds: [],
  },
  {
    id: 2,
    content: 'PostgreSQL — это объектно-реляционная система управления базами данных (ОРСУБД) с открытым исходным кодом. Разработка PostgreSQL началась в 1986 году в Калифорнийском университете в Беркли под руководством профессора Майкла Стоунбрейкера. Система отличается высокой надежностью, масштабируемостью и соответствием стандартам SQL. PostgreSQL поддерживает сложные запросы, внешние ключи, триггеры, представления и транзакционную целостность. Благодаря своей архитектуре PostgreSQL может эффективно обрабатывать как небольшие приложения, так и крупные корпоративные системы с терабайтами данных.',
    type: 'paragraph',
    task: {
      id: 21,
      title: 'Вычитать текст абзаца и проверить исторические даты (1986 год).',
    },
    relatedIds: [3, 4],
  },
  {
    id: 3,
    content: psql,
    type: 'image',
    description: 'Архитектура системы PostgreSQL',
    relatedIds: [],
  },
  {
    id: 4,
    content: 'Основными компонентами архитектуры PostgreSQL являются клиентские приложения, серверные процессы и подсистема хранения данных. Клиентские приложения подключаются к серверу через сетевой протокол TCP/IP или локальные сокеты. Каждое клиентское соединение обслуживается отдельным серверным процессом, который выполняет SQL-запросы и возвращает результаты. Подсистема хранения включает в себя менеджер буферного кэша, систему управления транзакциями (MVCC), журнал предзаписи (WAL) и механизмы индексирования. Такая архитектура обеспечивает высокую производительность и надежность системы при одновременной работе множества пользователей.',
    type: 'paragraph',
    relatedIds: [],
  },
  {
    id: 5,
    content: JSON.stringify({
      headers: ['Версия', 'Дата выпуска', 'Основные изменения', 'Срок поддержки'],
      rows: [
        ['PostgreSQL 16', 'Сентябрь 2023', 'Улучшения производительности запросов, параллельные операции', 'До ноября 2028'],
        ['PostgreSQL 15', 'Октябрь 2022', 'Оптимизация сортировки, MERGE команда', 'До ноября 2027'],
        ['PostgreSQL 14', 'Сентябрь 2021', 'Улучшения JSON, мультидиапазонные типы', 'До ноября 2026'],
        ['PostgreSQL 13', 'Сентябрь 2020', 'Улучшения индексов B-tree, параллельная очистка', 'До ноября 2025']
      ]
    }),
    type: 'table',
    description: 'Версии PostgreSQL и их характеристики',
    task: {
      id: 51,
      title: 'Расширить таблицу (добавить новые версии PostgreSQL).',
    },
    relatedIds: [],
  },
];

const App: React.FC = () => {
  const [fragments, setFragments] = useState<Fragment[]>(mockData);
  let imageNumber = 0;

  const updateFragments = (fragmentId: number, updates: Partial<Fragment>) => {
    setFragments(oldFragments => oldFragments.map(fragment => {
      if (fragment.id === fragmentId) {
        return { ...fragment, ...updates };
      }
      return fragment;
    }));
  };

  const addRelatedFragment = (fragmentId: number, newRelatedId: number) => {
    setFragments(oldFragments => oldFragments.map(fragment => {
      if (fragment.id === fragmentId) {
        return {...fragment, relatedIds: [...fragment.relatedIds, newRelatedId]};
      }
      return fragment;
    }));
  };

  const editRelatedfragment = (fragmentId: number, oldRelatedId: number, newRelatedId: number) => {
    setFragments(oldFragments => oldFragments.map(fragment => {
      if (fragment.id === fragmentId) {
        return {...fragment, relatedIds: [...fragment.relatedIds.filter(id => id !== oldRelatedId), newRelatedId]};
      }
      return fragment;
    }));
  };

  const deleteRelatedFragment = (fragmentId: number, deletedRelatedId: number) => {
    setFragments(oldFragments => oldFragments.map(fragment => {
      if (fragment.id === fragmentId) {
        return {...fragment, relatedIds: fragment.relatedIds.filter(id => id !== deletedRelatedId)};
      }
      return fragment;
    }));
  };

  const swapFragments = (index: number, direction: string) => {
    const newFragments = [...fragments];

    if (direction === 'up' && index > 0) {
      [newFragments[index], newFragments[index-1]] = [newFragments[index-1], newFragments[index]];
    }
    else if (direction === 'down' && index < newFragments.length - 1) {
      [newFragments[index], newFragments[index+1]] = [newFragments[index+1], newFragments[index]];
    }

    setFragments(newFragments);
  };

  return (
    <FragmentsContext.Provider value={{ fragments, addRelatedFragment, editRelatedfragment, deleteRelatedFragment }}>
      <div className='app'>
        <aside className='side-navigation'>
          <Navigation fragments={fragments}/>
        </aside>
        <main className='editor'>
          {fragments.map((fragment, index) => {
            if (fragment.type === 'image') imageNumber++;
            return (
              <Block 
                key={fragment.id}
                fragIndex={index}
                fragsLength={fragments.length}
                fragment={fragment}
                updateFragments={updateFragments}
                swapFragments={swapFragments}
                imageNumber={imageNumber}
              />
            );
          })}
        </main>
        <Statistics fragments={fragments}/>
      </div>
    </FragmentsContext.Provider>
  );
};

export default App;