import { useEffect } from 'react'
import { useState } from 'react'

export default function NewGamePage() {
    const [fields, setFields] = useState({
        title: '',
        description: '',
        rating: 0,
        categoryID: 0,
    })
    const [categories, setCategories] = useState([])
    useEffect(() => {
        async function fetchCategories() {
            const response = await fetch('http://localhost:3000/categories')
            const data = await response.json()
            setCategories(data)
            setFields(actual => ({...actual, categoryId: data[0].id})
        }
        fetchCategories()
    }, [])

    return (
        <section className="container">
            <h1>Add a new game</h1>
            <form>
                {/* TITLE */}
                <div className="mb-3">
                    <label htmlFor="title" className="form-label text-white">
                        Game title
                    </label>
                    <input
                        id="title"
                        type="text"
                        className="form-control"
                        value={fields.title}
                        onChange={e => setFields(actual => ({ ...actual, title: e.target.value }))}
                    />
                </div>
                {/* DESCRIPTION */}
                <div className="mb-3">
                    <label htmlFor="content" className="form-label text-white">
                        Put the description here
                    </label>
                    <textarea
                        id="content"
                        className="form-control"
                        rows={6}
                        value={fields.description}
                        onChange={e => setFields(actual => ({ ...actual, description: e.target.value }))}
                    ></textarea>
                </div>
                {/* RATING */}

                {/* CATEGORYID */}
                <div className="mb-3">
                    <label htmlFor="category" className="form-label text-white">Post category</label>
                    <select id="category" className="form-select" value={fields.categoryId} onChange={e => setFields(actual => ({...actual, categoryId: Number(e.target. value)}))}>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>

                        ))}
                    </select>
                </div>
            </form>
        </section>
    )
}