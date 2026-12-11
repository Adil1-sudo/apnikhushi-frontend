import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Mail,
  Phone,
  User,
  MessageSquare,
  Trash2,
  CheckCircle2,
  Circle,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import AdminLayout from "../layouts/AdminLayout";
import api from "../api/client";
import "./ContactMessages.css";

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [counts, setCounts] = useState({ total: 0, unread: 0, read: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const debounceRef = useRef(null);

  const load = async (overrides = {}) => {
    setLoading(true);
    try {
      const params = {};
      const f = { is_read: filter, search, ...overrides };
      if (f.is_read !== "") params.is_read = f.is_read;
      if (f.search && f.search.trim()) params.search = f.search.trim();

      const { data } = await api.get("/admin/contact-messages", { params });
      setMessages(data.messages || []);
      setCounts(data.counts || { total: 0, unread: 0, read: 0 });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [filter]);

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      load({ search });
    }, 400);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [search]);

  const handleFilterChange = (val) => {
    setFilter(val);
  };

  const toggleRead = async (msg) => {
    try {
      await api.patch(`/admin/contact-messages/${msg.id}`, {
        is_read: msg.is_read ? 0 : 1,
      });
      setSelected((prev) =>
        prev ? { ...prev, is_read: !prev.is_read } : null,
      );
      load();
    } catch (err) {
      alert("Failed to update");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message permanently?")) return;
    try {
      await api.delete(`/admin/contact-messages/${id}`);
      setSelected(null);
      load();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const openMessage = async (msg) => {
    setSelected(msg);
    // Auto-mark as read when opened
    if (!msg.is_read) {
      try {
        await api.patch(`/admin/contact-messages/${msg.id}`, { is_read: 1 });
        load();
      } catch (_) {}
    }
  };

  const roleLabel = { family: "Family", owner: "Venue Owner", other: "Other" };

  return (
    <AdminLayout>
      <div className="contact-messages-page">
        <div className="cm-header">
          <div>
            <h1>Contact Messages</h1>
            <p>
              Inquiries and messages from families and venue owners via the
              Contact page.
            </p>
          </div>
          <div className="cm-stats">
            <div className="cm-stat">
              <MessageSquare size={16} />
              <strong>{counts.total}</strong>
              <span>Total</span>
            </div>
            <div className="cm-stat unread">
              <Circle size={16} />
              <strong>{counts.unread}</strong>
              <span>Unread</span>
            </div>
            <div className="cm-stat read">
              <CheckCircle2 size={16} />
              <strong>{counts.read}</strong>
              <span>Read</span>
            </div>
          </div>
        </div>

        <div className="cm-toolbar">
          <div className="cm-filter-tabs">
            <button
              className={`cm-filter-btn ${filter === "" ? "active" : ""}`}
              onClick={() => handleFilterChange("")}
            >
              All <span className="cm-count">{counts.total}</span>
            </button>
            <button
              className={`cm-filter-btn ${filter === "0" ? "active" : ""}`}
              onClick={() => handleFilterChange("0")}
            >
              Unread <span className="cm-count">{counts.unread}</span>
            </button>
            <button
              className={`cm-filter-btn ${filter === "1" ? "active" : ""}`}
              onClick={() => handleFilterChange("1")}
            >
              Read <span className="cm-count">{counts.read}</span>
            </button>
          </div>
          <div className="cm-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search name, phone or message..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p style={{ padding: 40, textAlign: "center", color: "#999" }}>
            Loading messages...
          </p>
        ) : messages.length === 0 ? (
          <div className="cm-empty">
            <MessageSquare
              size={48}
              style={{ opacity: 0.3, marginBottom: 12 }}
            />
            <p>No contact messages yet.</p>
            <small>
              Messages submitted via the public Contact page will appear here.
            </small>
          </div>
        ) : (
          <div className="cm-table-wrap">
            <table className="cm-table">
              <thead>
                <tr>
                  <th>STATUS</th>
                  <th>NAME</th>
                  <th>PHONE</th>
                  <th>ROLE</th>
                  <th>MESSAGE PREVIEW</th>
                  <th>RECEIVED</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr
                    key={m.id}
                    className={!m.is_read ? "unread" : ""}
                    onClick={() => openMessage(m)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>
                      {m.is_read ? (
                        <span className="status-pill read">
                          <CheckCircle2 size={12} /> Read
                        </span>
                      ) : (
                        <span className="status-pill unread">
                          <Circle size={12} /> Unread
                        </span>
                      )}
                    </td>
                    <td>
                      <strong>{m.name}</strong>
                    </td>
                    <td>{m.phone}</td>
                    <td>{roleLabel[m.role] || m.role}</td>
                    <td className="preview-cell">
                      {m.message.length > 60
                        ? m.message.slice(0, 60) + "…"
                        : m.message}
                    </td>
                    <td>
                      {m.created_at?.split(" ")[0]}
                      <br />
                      <small style={{ color: "#999" }}>
                        {m.created_at?.split(" ")[1]}
                      </small>
                    </td>
                    <td>
                      <button
                        className="cm-icon-btn delete"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(m.id);
                        }}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal */}
        {selected && (
          <div className="cm-modal-backdrop" onClick={() => setSelected(null)}>
            <div className="cm-modal" onClick={(e) => e.stopPropagation()}>
              <button
                className="cm-modal-close"
                onClick={() => setSelected(null)}
              >
                <X size={20} />
              </button>

              <div className="cm-modal-header">
                <div className="cm-modal-avatar">
                  {selected.name
                    ?.split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <h2>{selected.name}</h2>
                  <p>Received {selected.created_at}</p>
                </div>
              </div>

              <div className="cm-modal-details">
                <div>
                  <Phone size={16} />{" "}
                  <a href={`tel:${selected.phone}`}>{selected.phone}</a>
                </div>
                {selected.email && (
                  <div>
                    <Mail size={16} />{" "}
                    <a href={`mailto:${selected.email}`}>{selected.email}</a>
                  </div>
                )}
                <div>
                  <User size={16} /> {roleLabel[selected.role] || selected.role}
                </div>
              </div>

              <div className="cm-modal-message">
                <small>MESSAGE</small>
                <p>{selected.message}</p>
              </div>

              <div className="cm-modal-actions">
                <button
                  className={`cm-btn ${selected.is_read ? "secondary" : "success"}`}
                  onClick={() => toggleRead(selected)}
                >
                  {selected.is_read ? "Mark as Unread" : "Mark as Read"}
                </button>
                <a
                  href={`https://wa.me/${selected.phone.replace(/\s/g, "").replace(/^0/, "92")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="cm-btn whatsapp"
                >
                  Reply on WhatsApp
                </a>
                <button
                  className="cm-btn danger"
                  onClick={() => handleDelete(selected.id)}
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ContactMessages;
