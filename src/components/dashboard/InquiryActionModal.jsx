import React from 'react';
import { X, Phone, Calendar, Users, MessageSquare, PhoneCall, CheckCircle2, Clock } from 'lucide-react';
import './InquiryActionModal.css';

const InquiryActionModal = ({ inquiry, onClose, onUpdateStatus }) => {
  if (!inquiry) return null;

  const whatsappLink = `https://wa.me/${inquiry.customer_phone.replace(/\s/g, '').replace(/^0/, '92')}`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={20}/></button>

        <div className="modal-header">
          <div className="inquiry-avatar">
            {inquiry.customer_name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2>{inquiry.customer_name}</h2>
            <p>Received on {inquiry.created_at?.split(' ')[0]}</p>
          </div>
          <span className={`status-pill ${inquiry.status}`}>{inquiry.status}</span>
        </div>

        <div className="modal-detail-grid">
          <div className="detail-item"><Phone size={16}/><div><small>PHONE</small><strong>{inquiry.customer_phone}</strong></div></div>
          <div className="detail-item"><Calendar size={16}/><div><small>EVENT DATE</small><strong>{inquiry.event_date || '—'}</strong></div></div>
          <div className="detail-item"><Users size={16}/><div><small>GUESTS</small><strong>{inquiry.guests_count || '—'}</strong></div></div>
          <div className="detail-item"><Clock size={16}/><div><small>STATUS</small><strong>{inquiry.status}</strong></div></div>
        </div>

        {inquiry.message && (
          <div className="modal-message-box">
            <MessageSquare size={16}/>
            <div><small>MESSAGE</small><p>{inquiry.message}</p></div>
          </div>
        )}

        <div className="inquiry-quick-actions">
          <a href={`tel:${inquiry.customer_phone}`} className="quick-btn call"><PhoneCall size={16}/> Call Now</a>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="quick-btn whatsapp"><MessageSquare size={16}/> WhatsApp</a>
        </div>

        <div className="modal-actions">
          {inquiry.status !== 'contacted' && (
            <button className="modal-btn success" onClick={() => onUpdateStatus('contacted')}>
              <CheckCircle2 size={16}/> Mark as Contacted
            </button>
          )}
          {inquiry.status !== 'closed' && (
            <button className="modal-btn danger" onClick={() => onUpdateStatus('closed')}>
              <X size={16}/> Mark as Closed
            </button>
          )}
          <button className="modal-btn secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default InquiryActionModal;