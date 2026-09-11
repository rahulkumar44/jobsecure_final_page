import React, { useEffect, useState } from "react";
import { Star, Trash2, Edit } from "lucide-react";
import PageLayout from "../layout/PageLayout";

const isAdmin = true; // 🔐 ADMIN FLAG (replace later)

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [editId, setEditId] = useState(null);

  /* Load reviews */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(saved);
  }, []);

  /* Save to storage */
  const persist = (data) => {
    localStorage.setItem("reviews", JSON.stringify(data));
    setReviews(data);
  };

  /* Submit / Update */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment || rating === 0) return;

    if (editId) {
      const updated = reviews.map((r) =>
        r.id === editId ? { ...r, name, comment, rating } : r
      );
      persist(updated);
      setEditId(null);
    } else {
      persist([
        {
          id: Date.now(),
          name,
          comment,
          rating,
          date: new Date().toLocaleDateString(),
        },
        ...reviews,
      ]);
    }

    setName("");
    setComment("");
    setRating(0);
  };

  /* Delete */
  const deleteReview = (id) => {
    if (!window.confirm("Delete this review?")) return;
    persist(reviews.filter((r) => r.id !== id));
  };

  /* Edit */
  const editReview = (r) => {
    setEditId(r.id);
    setName(r.name);
    setComment(r.comment);
    setRating(r.rating);
  };

  /* Average rating */
  const avgRating =
    reviews.reduce((a, b) => a + b.rating, 0) / (reviews.length || 1);

  /* Rating distribution */
  const ratingCount = [1, 2, 3, 4, 5].map(
    (n) => reviews.filter((r) => r.rating === n).length
  );

  return (
    <PageLayout title="Reviews & Ratings">

      {/* ⭐ AVERAGE RATING */}
      <div className="mb-10 bg-white dark:bg-gray-800 p-6 rounded-xl border dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Overall Rating
        </h2>

        <div className="flex items-center gap-3 mt-2">
          <span className="text-4xl font-bold text-yellow-400">
            {avgRating.toFixed(1)}
          </span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={22}
                fill={avgRating >= i ? "#facc15" : "none"}
                className={avgRating >= i ? "text-yellow-400" : "text-gray-400"}
              />
            ))}
          </div>
          <span className="text-gray-500 dark:text-gray-400">
            ({reviews.length} reviews)
          </span>
        </div>

        {/* 📊 ANALYTICS */}
        <div className="mt-4 space-y-2">
          {[5, 4, 3, 2, 1].map((star, i) => {
            const count = ratingCount[star - 1];
            const percent = reviews.length
              ? (count / reviews.length) * 100
              : 0;

            return (
              <div key={star} className="flex items-center gap-3">
                <span className="w-10 text-sm">{star} ★</span>
                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded">
                  <div
                    className="h-2 bg-yellow-400 rounded"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="text-sm text-gray-500">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ✍ REVIEW FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl border dark:border-gray-700 mb-10"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
          {editId ? "Edit Review" : "Write a Review"}
        </h3>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full mb-3 p-2 rounded border bg-white dark:bg-gray-900 dark:border-gray-700"
        />

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder="Your experience"
          className="w-full mb-3 p-2 rounded border bg-white dark:bg-gray-900 dark:border-gray-700"
        />

        <div className="flex gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={26}
              onClick={() => setRating(i)}
              className={
                rating >= i ? "text-yellow-400" : "text-gray-400"
              }
              fill={rating >= i ? "#facc15" : "none"}
            />
          ))}
        </div>

        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded">
          {editId ? "Update Review" : "Submit Review"}
        </button>
      </form>

      {/* 💬 REVIEWS LIST */}
      <div className="space-y-6">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl border dark:border-gray-700"
          >
            <div className="flex justify-between">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                {r.name}
              </h4>

              {isAdmin && (
                <div className="flex gap-3">
                  <Edit
                    size={18}
                    className="cursor-pointer text-blue-500"
                    onClick={() => editReview(r)}
                  />
                  <Trash2
                    size={18}
                    className="cursor-pointer text-red-500"
                    onClick={() => deleteReview(r.id)}
                  />
                </div>
              )}
            </div>

            <div className="flex my-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={16}
                  fill={r.rating >= i ? "#facc15" : "none"}
                  className={r.rating >= i ? "text-yellow-400" : "text-gray-400"}
                />
              ))}
            </div>

            <p className="text-gray-700 dark:text-gray-300">{r.comment}</p>
            <p className="text-xs text-gray-500 mt-1">{r.date}</p>
          </div>
        ))}
      </div>
    </PageLayout>
  );
};

export default Reviews;
