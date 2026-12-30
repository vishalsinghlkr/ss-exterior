"use client";

import { useState } from "react";
import { ArrowUpRight, Check, MapPin, Ruler } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { siteConfig } from "@/config/site";

export default function Enquiry() {
  const [name, setName] = useState("");
  const [service, setService] = useState("Complete exterior elevation");
  const [area, setArea] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [partner, setPartner] = useState("7905080922");
  const message = `Hello SS Exterior! My name is ${name.trim()}.\n\nI would like to discuss a project.\nService: ${service}\nLocation: ${location.trim()}\nApproximate area: ${area ? `${Number(area).toLocaleString("en-IN")} sq. ft.` : "To be measured"}${notes.trim() ? `\nProject notes: ${notes.trim()}` : ""}\n\nPlease help me with material options and arranging a site consultation.`;

  return (
    <div id="enquiry" className="enquiry-panel">
      <span id="estimator" className="anchor-marker" aria-hidden="true" />
      <div className="enquiry-heading">
        <span className="eyebrow">Tell us a little about your project</span>
        <span className="enquiry-heading-icon">
          <ArrowUpRight size={24} />
        </span>
      </div>
      <form
        action={`https://wa.me/91${partner}`}
        method="get"
        target="_blank"
        rel="noopener noreferrer"
        className="enquiry-form"
      >
        <input type="hidden" name="text" value={message} />
        <div className="field-grid">
          <div className="form-field">
            <label htmlFor="enquiry-name">
              Your name <span>*</span>
            </label>
            <input
              id="enquiry-name"
              autoComplete="name"
              placeholder="How should we address you?"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={100}
            />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-location">
              Project location <span>*</span>
            </label>
            <div className="input-with-icon">
              <MapPin size={16} />
              <input
                id="enquiry-location"
                autoComplete="address-level2"
                placeholder="City or neighbourhood"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                required
                maxLength={150}
              />
            </div>
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-service">What are you planning?</label>
          <select
            id="enquiry-service"
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            <option>Complete exterior elevation</option>
            <option>ACP exterior cladding</option>
            <option>HPL panels</option>
            <option>WPC / aluminium louvers & decking</option>
            <option>Interior wall finishes & flooring</option>
            <option>MS structural & aluminium work</option>
            <option>I would like your recommendation</option>
          </select>
        </div>
        <div className="field-grid">
          <div className="form-field">
            <label htmlFor="enquiry-area">
              Approximate area <span className="optional">(optional)</span>
            </label>
            <div className="input-with-icon">
              <Ruler size={16} />
              <input
                id="enquiry-area"
                type="number"
                min="1"
                max="1000000"
                step="1"
                inputMode="numeric"
                placeholder="Area in sq. ft."
                value={area}
                onChange={(event) => setArea(event.target.value)}
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-partner">Connect with</label>
            <select
              id="enquiry-partner"
              value={partner}
              onChange={(event) => setPartner(event.target.value)}
            >
              {siteConfig.contact.partners.map((person) => (
                <option key={person.phone} value={person.phone}>
                  {person.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-notes">
            Anything else we should know?{" "}
            <span className="optional">(optional)</span>
          </label>
          <textarea
            id="enquiry-notes"
            rows={3}
            maxLength={1200}
            placeholder="Your ideas, preferred finishes, or project timeline…"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>
        <button type="submit" className="button button-dark enquiry-submit">
          <WhatsAppIcon /> Start a conversation <ArrowUpRight size={18} />
        </button>
        <p className="form-note">
          <Check size={14} /> Opens a prepared WhatsApp message for you to
          review.
        </p>
      </form>
    </div>
  );
}
