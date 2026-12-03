function FilmFilters({ filters, onChange, onReset }) {
    return (
        <div className="filters-bar">
      <input
        type="text"
        name="search"
        value={filters.search}
        onChange={onChange}
        placeholder="Наприклад: Totoro"
        aria-label="Пошук за назвою"
      />
      <select
        name="director"
        value={filters.director}
        onChange={onChange}
        aria-label="Режисер"
      >
        <option value="all">Усі режисери</option>
        <option value="Hayao Miyazaki">Хаяо Міядзакі</option>
        <option value="Isao Takahata">Ісао Такахата</option>
        <option value="other">Інші режисери</option>
      </select>
      <select
        name="sort"
        value={filters.sort}
        onChange={onChange}
        aria-label="Сортування"
      >
        <option value="old">Спочатку старі</option>
        <option value="new">Спочатку нові</option>
        <option value="rating">За рейтингом (від найвищого)</option>
      </select>

      <button type="button" onClick={onReset}>
        Скинути
      </button>
    </div>
    )
}

export default FilmFilters