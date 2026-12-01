export default function NewGamePage() {
    const [fields, setFields] = useState({
        title: '',
        description: '',
        rating: 0,
        categoryID: 0,
    })
  return (
    <section className="container">
        <h1>Add a new game</h1>
        <form>
            {/* TITLE */}
            <div className="mb-3">
                <label htmlFor="title" className="form-label">
                    Game title
                </label>
                <input id="title" type="text" rows={6} className="form-control" value={fields.title} onChange={e => setFields((actual) => ({...actual, title: e.target.value})) }/>
            </div>
            {/* DESCRIPTION */}
            <div className="mb-3">
                <label htmlFor="content" className="form-label">
                    Put the description here
                </label>
                <textarea id="content" type="text" className="form-control" value={fields.description} onChange={e => setFields((actual) => ({...actual, description: e.target.value}))}></textarea>
            </div>
            {/* RATING */}
        </form>
    </section>>
  )
}