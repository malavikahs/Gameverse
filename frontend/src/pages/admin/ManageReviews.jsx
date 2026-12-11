
import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Star,
  Eye,
  Trash2,
  CheckCircle,
  XCircle,
  X
} from "lucide-react";
import "./ManageReviews.css";

const API_URL = "http://localhost:8080/api/admin/reviews";

export default function ManageReviews() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedReview, setSelectedReview] = useState(null);

  const token = localStorage.getItem("token");

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  });

  // Fetch all reviews
  const fetchReviews = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      if (!response.ok) {
        throw new Error("Unable to load reviews.");
      }

      const data = await response.json();

      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Approve or reject a review
  const updateReviewStatus = async (id, status) => {
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/${id}/status`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({ status })
      });

      if (!response.ok) {
        throw new Error("Unable to update review status.");
      }

      setReviews((previous) =>
        previous.map((review) =>
          review.id === id ? { ...review, status } : review
        )
      );

      setSelectedReview((previous) =>
        previous?.id === id ? { ...previous, status } : previous
      );

      setSuccess(`Review ${status.toLowerCase()} successfully!`);
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete a review
  const deleteReview = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });

      if (!response.ok) {
        throw new Error("Unable to delete review.");
      }

      setReviews((previous) =>
        previous.filter((review) => review.id !== id)
      );

      if (selectedReview?.id === id) {
        setSelectedReview(null);
      }

      setSuccess("Review deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredReviews = reviews.filter((review) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (review.customerName || "").toLowerCase().includes(searchText) ||
      (review.gameTitle || "").toLowerCase().includes(searchText) ||
      (review.comment || "").toLowerCase().includes(searchText);

    const matchesRating =
      ratingFilter === "All" ||
      String(review.rating) === ratingFilter;

    return matchesSearch && matchesRating;
  });

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + Number(review.rating || 0),
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  const pendingCount = reviews.filter(
    (review) => review.status === "Pending"
  ).length;

  const approvedCount = reviews.filter(
    (review) => review.status === "Approved"
  ).length;

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "N/A"
      : parsedDate.toLocaleDateString("en-IN");
  };

  const renderStars = (rating) => {
    const value = Math.max(
      0,
      Math.min(5, Math.round(Number(rating) || 0))
    );

    return (
      <span className="review-stars">
        {"★".repeat(value)}
        {"☆".repeat(5 - value)}
      </span>
    );
  };

  return (
    <div className="manage-reviews-page">

      {/* Header */}
      <div className="reviews-header">
        <div>
          <h1>Manage Reviews</h1>
          <p>Monitor and manage customer feedback.</p>
        </div>

        <button
          className="reviews-refresh-btn"
          onClick={fetchReviews}
          type="button"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Messages */}
      {error && <div className="reviews-error">{error}</div>}
      {success && <div className="reviews-success">{success}</div>}

      {/* Statistics */}
      <div className="reviews-stats-grid">

        <div className="review-stat-card">
          <Star size={25} />
          <div>
            <p>Total Reviews</p>
            <h2>{reviews.length}</h2>
          </div>
        </div>

        <div className="review-stat-card">
          <Star size={25} />
          <div>
            <p>Average Rating</p>
            <h2>{averageRating} / 5</h2>
          </div>
        </div>

        <div className="review-stat-card">
          <CheckCircle size={25} />
          <div>
            <p>Approved Reviews</p>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="review-stat-card">
          <XCircle size={25} />
          <div>
            <p>Pending Reviews</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

      </div>

      {/* Reviews Table */}
      <div className="reviews-table-card">

        <div className="reviews-toolbar">
          <div>
            <h2>Customer Feedback</h2>
            <span>{filteredReviews.length} reviews found</span>
          </div>

          <div className="reviews-filters">

            <div className="reviews-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search customer or game..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value="All">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>

          </div>
        </div>

        {loading ? (
          <div className="reviews-loading">
            Loading reviews...
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="reviews-empty">
            <Star size={45} />
            <h3>No reviews found</h3>
            <p>Customer reviews will appear here.</p>
          </div>
        ) : (

          <div className="reviews-table-wrapper">
            <table className="reviews-table">

              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Game</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredReviews.map((review) => (
                  <tr key={review.id}>

                    <td>
                      <strong>
                        {review.customerName || "Customer"}
                      </strong>
                    </td>

                    <td>{review.gameTitle || "N/A"}</td>

                    <td>
                      <div className="review-rating-cell">
                        {renderStars(review.rating)}
                        <span>{review.rating ?? 0}/5</span>
                      </div>
                    </td>

                    <td className="review-comment">
                      {review.comment || "No comment"}
                    </td>

                    <td>{formatDate(review.createdAt)}</td>

                    <td>
                      <span
                        className={`review-status ${String(
                          review.status || "Pending"
                        ).toLowerCase()}`}
                      >
                        {review.status || "Pending"}
                      </span>
                    </td>

                    <td>
                      <div className="review-actions">

                        <button
                          type="button"
                          className="review-view-btn"
                          title="View review"
                          onClick={() => setSelectedReview(review)}
                        >
                          <Eye size={17} />
                        </button>

                        {review.status !== "Approved" && (
                          <button
                            type="button"
                            className="review-approve-btn"
                            title="Approve review"
                            onClick={() =>
                              updateReviewStatus(review.id, "Approved")
                            }
                          >
                            <CheckCircle size={17} />
                          </button>
                        )}

                        {review.status !== "Rejected" && (
                          <button
                            type="button"
                            className="review-reject-btn"
                            title="Reject review"
                            onClick={() =>
                              updateReviewStatus(review.id, "Rejected")
                            }
                          >
                            <XCircle size={17} />
                          </button>
                        )}

                        <button
                          type="button"
                          className="review-delete-btn"
                          title="Delete review"
                          onClick={() => deleteReview(review.id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>

      {/* Review Details Modal */}
      {selectedReview && (
        <div
          className="review-modal-overlay"
          onClick={() => setSelectedReview(null)}
        >
          <div
            className="review-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="review-modal-header">
              <div>
                <h2>Review Details</h2>
                <p>Review ID: #{selectedReview.id}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedReview(null)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="review-modal-content">
              <p>
                <strong>Customer:</strong>{" "}
                {selectedReview.customerName || "N/A"}
              </p>

              <p>
                <strong>Game:</strong>{" "}
                {selectedReview.gameTitle || "N/A"}
              </p>

              <p>
                <strong>Rating:</strong>{" "}
                {renderStars(selectedReview.rating)}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {formatDate(selectedReview.createdAt)}
              </p>

              <p>
                <strong>Comment:</strong>
              </p>

              <div className="review-full-comment">
                {selectedReview.comment || "No comment provided."}
              </div>

              <p>
                <strong>Status:</strong>{" "}
                {selectedReview.status || "Pending"}
              </p>
            </div>

            <button
              type="button"
              className="review-modal-close"
              onClick={() => setSelectedReview(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
