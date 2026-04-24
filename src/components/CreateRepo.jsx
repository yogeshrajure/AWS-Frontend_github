import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./createRepo.css";
import Navbar from "./Navbar";

const CreateRepo = () => {
  const [repoName, setRepoName] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!repoName.trim()) {
      setError("Repository name is required");
      return;
    }

    setLoading(true);

    try {
      const userId = localStorage.getItem("userId");

      const response = await fetch("http://localhost:3002/repo/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: repoName,
          description: description,
          visibility: isPublic,
          owner: userId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Successfully created - navigate back to dashboard
        navigate("/");
      } else {
        setError(data.message || "Failed to create repository");
      }
    } catch (err) {
      console.error("Error creating repository:", err);
      setError("An error occurred while creating the repository");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="create-repo-container">
        <div className="create-repo-card">
          <h2>Create a new repository</h2>
          <p className="subtitle">
            A repository contains all project files, including the revision history.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="repoName">
                Repository name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="repoName"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                placeholder="my-awesome-project"
                className="form-input"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description (optional)</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="A short description of your project"
                className="form-textarea"
                rows="3"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="visibility-label">Visibility</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="visibility"
                    checked={isPublic}
                    onChange={() => setIsPublic(true)}
                    disabled={loading}
                  />
                  <div>
                    <strong>Public</strong>
                    <p>Anyone can see this repository</p>
                  </div>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="visibility"
                    checked={!isPublic}
                    onChange={() => setIsPublic(false)}
                    disabled={loading}
                  />
                  <div>
                    <strong>Private</strong>
                    <p>You choose who can see this repository</p>
                  </div>
                </label>
              </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => navigate("/")}
                disabled={loading}
              >
                Cancel
              </button>
              <button type="submit" className="btn-create" disabled={loading}>
                {loading ? "Creating..." : "Create repository"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateRepo;