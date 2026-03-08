import './Toolbar.css';

export function Toolbar({ filters, selected, onSelectFilter }) {
    return (
        <>
            <div className='toolbar'>
                {filters.map(filter => (
                    <div key={filter}
                        className={filter === selected ? "selected-filter" : "filter"}
                        onClick={e => onSelectFilter(e.target.textContent)}>
                        {filter}
                    </div>
                ))}
            </div>
        </>
    )
}