import React, { useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import "./SearchBar.css";

const SearchBar = ({ blogs, onSelectBlog }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = (value) => {
    setSearchTerm(value);

    if (value.trim().length === 0) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const filtered = blogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(value.toLowerCase()) ||
        blog.content.toLowerCase().includes(value.toLowerCase()) ||
        blog.author.toLowerCase().includes(value.toLowerCase()),
    );

    setResults(filtered);
    setIsOpen(true);
  };

  const handleSelectBlog = (blog) => {
    onSelectBlog(blog);
    setSearchTerm("");
    setResults([]);
    setIsOpen(false);
  };

  const handleClear = () => {
    setSearchTerm("");
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search blogs, authors, keywords..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => searchTerm.length > 0 && setIsOpen(true)}
          className="search-input"
        />
        {searchTerm && (
          <button className="clear-btn" onClick={handleClear}>
            <FaTimes />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="search-results">
          {results.length > 0 ? (
            <div className="results-list">
              {results.map((blog) => (
                <div
                  key={blog.id}
                  className="result-item"
                  onClick={() => handleSelectBlog(blog)}
                >
                  <div className="result-content">
                    <p className="result-title">{blog.title}</p>
                    <p className="result-author">by {blog.author}</p>
                    <p className="result-preview">
                      {blog.content.substring(0, 80)}...
                    </p>
                  </div>
                  <div className="result-meta">
                    <span className="result-stat">❤️ {blog.likes || 0}</span>
                    <span className="result-stat">👁️ {blog.views || 0}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No blogs found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
