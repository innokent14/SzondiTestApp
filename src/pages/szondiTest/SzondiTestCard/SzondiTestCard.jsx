import './SzondiTestCard.css';

function SzondyTestCard({ src, id, selected }) {
  
  return (
    <li>
      <img
        data-radical={id}
        className={'img-card' + (selected === true ? ' selected' : '')}
        src={src}
        alt=""
        data-selected={selected ? true : false}
      />
    </li>
  );
}

export default SzondyTestCard;
