import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { urlConfig } from '../../config';
import './SearchPage.css';

function SearchPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState('');
    const [condition, setCondition] = useState('');
    const [age, setAge] = useState(10);
    const [searchResults, setSearchResults] = useState([]);
    const [categories, setCategories] = useState([]);
    const [conditions, setConditions] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(`${urlConfig.backendUrl}/api/gifts`);

                if (!response.ok) {
                    throw new Error('Failed to fetch gifts');
                }

                const data = await response.json();

                setSearchResults(data);
                setCategories([...new Set(data.map(gift => gift.category))].sort());
                setConditions([...new Set(data.map(gift => gift.condition))].sort());
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleSearch = async () => {
        setLoading(true);
        setError('');

        try {
            const params = new URLSearchParams({
                name: searchQuery,
                category: category,
                condition: condition,
                age_years: age
            });

            const response = await fetch(
                `${urlConfig.backendUrl}/api/search?${params}`
            );

            if (!response.ok) {
                throw new Error('Search failed');
            }

            const data = await response.json();
            setSearchResults(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const goToDetailsPage = (productId) => {
        navigate(`/app/product/${productId}`);
    };

    return (
        <div className="container mt-5 search-page">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <h2 className="mb-4">Search Gifts</h2>

                    <div className="filter-section mb-3 p-3 border rounded">
                        <h5>Filters</h5>

                        <label htmlFor="category">Category</label>
                        <select id="category" className="form-select dropdown-filter"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}>
                            <option value="">All Categories</option>
                            {categories.map(item => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>

                        <label htmlFor="condition">Condition</label>
                        <select id="condition" className="form-select dropdown-filter"
                            value={condition}
                            onChange={(e) => setCondition(e.target.value)}>
                            <option value="">All Conditions</option>
                            {conditions.map(item => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>

                        <label htmlFor="age">Maximum Age: {age} years</label>
                        <input id="age" type="range"
                            className="form-range age-range-slider"
                            min="0" max="10" step="1"
                            value={age}
                            onChange={(e) => setAge(e.target.value)} />
                    </div>

                    <input type="text"
                        className="form-control search-input"
                        placeholder="Search gifts by name"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)} />

                    <button className="btn btn-primary search-button"
                        onClick={handleSearch} disabled={loading}>
                        Search
                    </button>

                    {loading ? (
                        <p>Loading...</p>
                    ) : error ? (
                        <div className="alert alert-danger">{error}</div>
                    ) : searchResults.length === 0 ? (
                        <div className="alert alert-info no-products-found">
                            No products found
                        </div>
                    ) : (
                        <div className="row">
                            {searchResults.map(gift => (
                                <div key={gift.id} className="col-12 col-sm-6 mb-4">
                                    <div className="card search-results-card">
                                        <img
                                            src={gift.image || '/static/presents.svg'}
                                            alt={gift.name}
                                            className="card-img-top"
                                        />
                                        <div className="card-body">
                                            <h5>{gift.name}</h5>
                                            <p>Category: {gift.category}</p>
                                            <p>Condition: {gift.condition}</p>
                                            <p>Age: {gift.age_years} years</p>
                                            <button className="btn btn-primary"
                                                onClick={() => goToDetailsPage(gift.id)}>
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SearchPage;
