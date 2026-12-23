import { bookingDurations, bookingServices } from '../../data/services';
import { useBooking } from '../../hooks/useBooking';
import { BookingSuccess } from './BookingSuccess';

export function BookingForm() {
  const {
    selectedPackage,
    service,
    setService,
    status,
    message,
    formRef,
    minDate,
    handleSubmit,
    resetBooking,
  } = useBooking();

  return (
    <section className="form-card" id="booking">
      {status === 'success' ? (
        <BookingSuccess reference={message} onReset={resetBooking} />
      ) : (
        <>
          <h2>Request a Booking</h2>
          <p>Fields marked * are required.</p>
          {selectedPackage && (
            <div className="package-choice">
              Selected package: <strong>{selectedPackage}</strong>
            </div>
          )}

          <form onSubmit={handleSubmit} ref={formRef}>
            <div className="form-grid">
              <label>
                Full Name *
                <input
                  name="name"
                  required
                  autoComplete="name"
                  maxLength={120}
                  placeholder="Your full name"
                />
              </label>

              <label>
                Email Address *
                <input
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  maxLength={150}
                  placeholder="Your email address"
                />
              </label>

              <label>
                Mobile Number *
                <input
                  name="mobile"
                  required
                  type="tel"
                  autoComplete="tel"
                  minLength={7}
                  maxLength={20}
                />
              </label>

              <label>
                Service Required *
                <select
                  name="service"
                  required
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                >
                  <option value="">Choose service</option>
                  {bookingServices.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Preferred Date *
                <input name="date" type="date" min={minDate} required />
              </label>

              <label>
                Preferred Time *
                <input name="time" type="time" required />
              </label>

              <label>
                Expected Recording Duration *
                <select name="duration" required defaultValue="">
                  <option value="">Choose duration</option>
                  {bookingDurations.map((duration) => (
                    <option key={duration} value={duration}>
                      {duration}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Number of Guests *
                <input
                  name="guests"
                  type="number"
                  min="1"
                  max="100"
                  required
                  placeholder="e.g. 2"
                />
              </label>

              <label className="wide">
                Additional Requirements
                <textarea
                  name="requirements"
                  rows={4}
                  maxLength={2500}
                  placeholder="Tell us a little about your project"
                />
              </label>

              <label className="honeypot" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <p className="privacy">
              Your details will be used to review your inquiry. Sessions are
              subject to availability; a request is not a confirmed booking.
            </p>

            {status === 'error' && (
              <div className="error" role="alert">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="button submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Submitting…' : 'Request a Booking'}
            </button>
          </form>
        </>
      )}
    </section>
  );
}
