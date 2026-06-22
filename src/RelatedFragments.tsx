import { useContext, useState } from "react";
import './RelatedFragments.css';
import deleteIcon from './assets/delete.png';
import editIcon from './assets/edit.png';
import addIcon from './assets/add.png';
import { FragmentsContext } from "./FragmentsContext";
import type { Fragment } from "./types";

interface relatedProp {
  relatedIds: number[];
  fragmentId: number;
}

const RelatedFragments: React.FC<relatedProp> = ({ relatedIds, fragmentId }) => {
  const [editingId, setEditingId] = useState(0);
  const [newEditingId, setNewEditingId] = useState(0);
  const [isAdding, setIsAdding] = useState(false);
  const [whichAddId, setWhichAddId] = useState(0);

  const context = useContext(FragmentsContext);

  if (!context) return null;

  const { fragments, addRelatedFragment, editRelatedfragment, deleteRelatedFragment } = context;

  const addRelatedFragmentClick = () => {
    addRelatedFragment(fragmentId, whichAddId);
    setWhichAddId(0);
    setIsAdding(false);
  };

  const editRelatedFragmentClick = () => {
    editRelatedfragment(fragmentId, editingId, newEditingId);
    setEditingId(0);
    setNewEditingId(0);
  };

  const printTypeText = (fragment: Fragment) => {
    if (fragment.type === 'image') {
      return 'Рисунок - ' + fragment.description;
    } 
    else if (fragment.type === 'table'){
      return 'Таблица - ' + fragment.description;
    }
    else if (fragment.type === 'heading'){
      return 'Заголовок - ' + fragment.content.substring(0, 30) + '...';
    }
    else {
      return 'Абзац - ' + fragment.content.substring(0, 30) + '...';
    }
  };

  return (
    <div className='related-frags'>
      <h4 className='related-frags-title'>Связи</h4>
      <div className='frags-list'>
        {relatedIds.map(relId => {
          const currFrag = fragments.find(fragment => fragment.id === relId);
          if (!currFrag) return null;
          return (
            <div key={relId} className='frag'>
              {editingId === relId ? (
                <>
                  <select
                    className='frag-select'
                    value={newEditingId}
                    onChange={(e) => setNewEditingId(Number(e.target.value))}
                  >
                    <option value={0}>Выбрать блок</option>
                    {fragments.filter(fragment => 
                      fragment.id !== fragmentId && (!relatedIds.includes(fragment.id) || fragment.id === editingId))
                      .map(correctFrag => 
                        <option key={correctFrag.id} value={correctFrag.id}>{printTypeText(correctFrag)}</option>
                      )
                    }
                  </select>
                  <div className='frag-actions'>
                    <button className='btn-save' onClick={editRelatedFragmentClick}>Сохранить</button>
                    <button className='btn-cancel' onClick={() => {setEditingId(0); setNewEditingId(0);}}>Отмена</button>
                  </div>
                </>
              ) : (
                <>
                  <p className='frag-text'>{printTypeText(currFrag)}</p>
                  <div className='frag-icons'>
                    <img className='edit-icon' onClick={() => setEditingId(relId)} src={editIcon}/>
                    <img className='delete-icon' onClick={() => deleteRelatedFragment(fragmentId, relId)} src={deleteIcon}/>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      {isAdding ? (
        <div className='new-related-frag'>
          <select 
            className='frag-select'
            value={whichAddId}
            onChange={(e) => setWhichAddId(Number(e.target.value))}
          >
            <option value={0}>Выбрать блок</option>
            {fragments.filter(fragment => 
              fragment.id !== fragmentId && !relatedIds.includes(fragment.id))
              .map(correctFrag => 
                <option key={correctFrag.id} value={correctFrag.id}>{printTypeText(correctFrag)}</option>
              )
            }
          </select>
          <div className='new-frag-icons'>
            <img className='new-add-icon' onClick={addRelatedFragmentClick} src={addIcon} />
            <img className='new-delete-icon' onClick={() => setIsAdding(false)} src={deleteIcon} />
          </div>
        </div>
      ) : (
        <button className='btn-add-link' onClick={() => {setWhichAddId(0); setIsAdding(true);}}>+ Добавить связь</button>
      )}
    </div>
  );
};

export default RelatedFragments;