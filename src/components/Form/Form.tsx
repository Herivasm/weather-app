import { ChangeEvent, FormEvent, useState } from 'react'
import { SearchTypes } from '../../types'
import { countries } from '../../data/countries'
import styles from './Form.module.css'
import Alert from '../Alert/Alert'

type formProps = {
    fetchWeather: (search: SearchTypes) => Promise<void>
}

export default function Form({ fetchWeather }: formProps) {
    const [search, setSearch] = useState<SearchTypes>({
        city: '',
        country: ''
    })

    const [alert, setAlert] = useState('')

    const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
        setSearch({
            ...search,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (Object.values(search).includes('')) {
            setAlert('Todos los campos son obligatorios.')
            return
        }
        fetchWeather(search)
    }

    return (
        <form
            className={styles.form}
            onSubmit={handleSubmit}
        >
            {alert && <Alert>{alert}</Alert>}
            <div className={styles.field}>
                <label htmlFor="city">Ciudad:</label>
                <input
                    type="text"
                    id="city"
                    name="city"
                    placeholder="Ciudad"
                    value={search.city}
                    onChange={handleChange}
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="country">País:</label>
                <select
                    id='country'
                    name='country'
                    value={search.city}
                    onChange={handleChange}
                >
                    <option value="">-- Seleccione un País --</option>
                    {countries.map(country => (
                        <option
                            key={country.code}
                            value={country.code}
                        >
                            {country.name}
                        </option>
                    ))}
                </select>
            </div>

            <input
                type="submit"
                value='Consultar Clima'
                className={styles.submit}
            />
        </form>
    )
}
