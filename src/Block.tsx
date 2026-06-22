import { useEffect, useRef, useState } from 'react';
import './Block.css';
import lamp from './assets/lamp.png';

import type { Fragment } from './types';
import RelatedFragments from './RelatedFragments';

interface propFragments {
  fragment: Fragment;
  fragIndex: number;
  fragsLength: number;
  updateFragments: (fragmentId: number, updates: Partial<Fragment>) => void;
  swapFragments: (id: number, direction: string) => void;
  imageNumber: number;
}

interface tableData {
  headers: string[];
  rows: string[][];
}

const Block: React.FC<propFragments> = ({ fragment, fragIndex, fragsLength, updateFragments, swapFragments, imageNumber }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newContent, setNewContent] = useState(fragment.content);
  const [newDescription, setNewDescription] = useState(fragment.description);
  const [showTask, setShowTask] = useState(false);
  const [showRelatedFragments, setShowRelatedFragments] = useState(false);

  const [tableData, setTableData] = useState<tableData>({headers: [], rows: []});

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const imageRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (textareaRef.current) 
      textareaRef.current.focus();
  }, [isEditing]);

  useEffect(() => {
    setNewContent(fragment.content);
    setNewDescription(fragment.description);
    if (fragment.type === 'table')
      setTableData(JSON.parse(fragment.content));
  }, [fragment.content, fragment.description]);

  const saveAction = () => {
    if (fragment.type === 'table')
      updateFragments(fragment.id, {content: JSON.stringify(tableData)});
    else
      updateFragments(fragment.id, {content: newContent, description: newDescription});
    setIsEditing(false);
  };

  const cancelAction = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape'){
      setNewContent(fragment.content);
      setNewDescription(fragment.description);
      setIsEditing(false);
    }
  };

  const cancelButtonClick = () => {
    if (fragment.type === 'table') 
      setTableData(JSON.parse(fragment.content));
    setNewContent(fragment.content);
    setNewDescription(fragment.description);
    setIsEditing(false);
  };

  const choiceImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const image = e.target.files;
    if (image) {
      const imageURL = URL.createObjectURL(image[0]);
      setNewContent(imageURL);
    }
  };

  const changeHeaderValue = (index: number, newValue: string) => {
    setTableData(prevData => {
      const newHeaders = [...prevData.headers];
      newHeaders[index] = newValue;
      return { ...prevData, headers: [...newHeaders] };
    });
  };

  const changeRowValue = (indexRow: number, indexCol: number, newValue: string) => {
    setTableData(prevData => {
      const newRows = [...prevData.rows];
      newRows[indexRow][indexCol] = newValue;
      return { ...prevData, rows: [...newRows] };
    });
  };

  // Редактирование картинки
  if (isEditing && fragment.type === 'image') {
    return (
      <div className='edit-image-block'>
        <img src={newContent} />
        <input 
          ref={imageRef}
          type="file"
          onChange={choiceImage}
          style={{display: 'none'}}
        />
        <button className='btn-choice-img'
          onClick={() => imageRef.current?.click()}
        >
          Выбрать картинку
        </button>
        <textarea 
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
        />
        <div className='edit-image-buttons'>
          <button className='button-save' onClick={saveAction}>Сохранить</button>
          <button className='button-cancel' onClick={cancelButtonClick}>Отмена</button>
        </div>
      </div>
    );
  }

  // Редактирование таблицы
  if (isEditing && fragment.type === 'table') {
    return (
      <div className='edit-table-block'>
        <div className='table-wrapper'>
          {fragment.type === 'table' && (
            <table className='editable-table'>
              <thead> 
                <tr>
                  {tableData.headers.map((header: string, index: number) =>
                    <th key={index}>
                      <input 
                        type='text'
                        value={header}
                        onChange={(e) => changeHeaderValue(index, e.target.value)}
                      />
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {tableData.rows.map((row: string[], indexRow: number) =>
                <tr key={indexRow}>
                  {row.map((item: string, indexCol) => 
                    <td key={indexCol}>
                      <input
                        type='text'
                        value={item}
                        onChange={(e) => changeRowValue(indexRow, indexCol, e.target.value)}
                      />
                    </td>
                  )}
                </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
        <div className='edit-table-buttons'>
          <button className='save-btn' onClick={saveAction}>Сохранить</button>
          <button className='cancel-btn' onClick={cancelButtonClick}>Отмена</button>
        </div>
      </div>
    );
  }

  // Редактирование НЕ картинки и НЕ таблицы
  if (isEditing && fragment.type !== 'image' && fragment.type !== 'table') {
    return (
      <div className='edit-block'>
        <textarea
          className='edit-block-textarea'
          ref={textareaRef}
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          onBlur={saveAction}
          onKeyDown={(e) => cancelAction(e)}
        />
      </div>
    );
  }

  // Без редактирования
  return (
    <div 
      id={`${fragment.id.toString()}`} 
      className={`${fragment.type === 'image' ? 'image-block' : 'block'}`}
      onDoubleClick={() => setIsEditing(true)}
    >
      {fragment.task && (
        <div className='marker'
          onClick={() => setShowTask(!showTask)}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          <img src={lamp} />
          <button
          >
            {showTask ? 'Скрыть задачу' : 'Открыть задачу'}
          </button>
        </div>
      )}
      <div className='show-related-frags'>
        <button 
          onClick={() => setShowRelatedFragments(!showRelatedFragments)}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          {showRelatedFragments ? 'Скрыть связи' : 'Показать связи'}
        </button>
      </div>
      {fragment.type === 'heading' &&
        <h1>{fragment.content}</h1>
      }
      {fragment.type === 'paragraph' &&
        <p>{fragment.content}</p>
      }
      {fragment.type === 'image' && (
        <figure className='figure-img'>
          <img src={fragment.content} />
          <figcaption>
            Рисунок {imageNumber} - {fragment.description}
          </figcaption>
        </figure>
      )}
      {fragment.type === 'table' && (
        <table>
          <thead> 
            <tr>
              {JSON.parse(fragment.content).headers.map((header: string, index: number) =>
                <th key={index}>{header}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {JSON.parse(fragment.content).rows.map((row: string[], indexRow: number) =>
              <tr key={indexRow}>
                {row.map((item: string, indexItem) => 
                  <td key={indexItem}>{item}</td>
                )}
              </tr>
            )}
          </tbody>
        </table>
      )}
      {showRelatedFragments && 
        <RelatedFragments relatedIds={fragment.relatedIds} fragmentId={fragment.id}/>
      }
      {showTask && fragment.task && (
        <div className='task'>
          <h4>Задача №{fragment.task.id}</h4>
          <p>{fragment.task.title}</p>
        </div>
      )}
      <div className='swap-buttons'>
        <button 
          className='up-button' 
          onClick={() => swapFragments(fragIndex, 'up')}
          disabled={fragIndex === 0 ? true : false}
        >↑</button>
        <button 
          className='down-button'
          onClick={() => swapFragments(fragIndex, 'down')}
          disabled={fragIndex === fragsLength - 1 ? true : false}
        >↓</button>
      </div>
    </div>
  );
};

export default Block;