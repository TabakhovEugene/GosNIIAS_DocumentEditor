import './Navigation.css';
import type { Fragment } from './types';

interface propFragments {
  fragments: Fragment[];
}

const Navigation: React.FC<propFragments> = ({ fragments }) => {
  let countImg = 0;

  const descriptionBlock = (fragment: Fragment) => {
    if (fragment.type === 'image') {
      countImg++;
      return `Рисунок ${countImg} - ${fragment.description}`;
    } 
    else if (fragment.type === 'table'){
      return 'Таблица - ' + fragment.description;
    }
    else {
      return fragment.content.substring(0, 30) + '...';
    }
  };

  const handleScroll = (fragmentId: string) => {
    let element = document.getElementById(fragmentId);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start'});
  };

  return (
    <nav className='nav'>
      <header className='nav-header'>Содержание документа</header>
      <ul>
        {fragments.map(fragment => (
          <li 
            key={fragment.id} 
            onClick={() => handleScroll(fragment.id.toString())}
          >
            {descriptionBlock(fragment)}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;