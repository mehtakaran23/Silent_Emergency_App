import React from "react";

const PrivacyPolicy = () => (
  <article className="privacy-page">
    <header className="page-header">
      <div>
        <div className="eyebrow">Silent Emergency App</div>
        <h1>Privacy Policy</h1>
        <p>What information the app uses to provide account, alert, and contact features.</p>
      </div>
    </header>

    <div className="privacy-content">
      <p className="privacy-intro">
        This policy describes the information handled by Silent Emergency App.
        The app is a communication aid and is not an emergency dispatch service.
      </p>

      <section>
        <h2>Information you provide</h2>
        <p>
          When you register, the app collects your name, a password, and at least
          one account identifier: an email address or phone number. Passwords
          are stored as bcrypt hashes by the backend, not as plain text.
        </p>
        <p>
          You may add emergency contacts with their names, relationships, phone
          numbers, email addresses, priority, and primary-contact designation.
          You can also update your own profile details and manage saved contacts
          in the app.
        </p>
      </section>

      <section>
        <h2>Location and SOS alerts</h2>
        <p>
          The app requests browser location access while an SOS is active. If
          access is granted and location is available, latitude, longitude,
          accuracy, and timestamps are sent to the backend and stored with the
          alert and location history. Location tracking stops when the alert is
          no longer active or the page stops tracking.
        </p>
        <p>
          During an SOS, the app uses the alert details and available location
          to prepare email notifications for eligible emergency contacts. A
          message may include your name, alert status and time, coordinates, a
          Google Maps link, and a secure contact-response link. The app does not
          make loud alarms or automatically call emergency services.
        </p>
      </section>

      <section>
        <h2>Email notifications and Gmail</h2>
        <p>
          The backend can use the Gmail API to send SOS notifications from the
          configured sender account to the email addresses saved for your
          eligible contacts. Gmail OAuth credentials are configured on the
          server and are not intended to be exposed to the frontend. The
          backend records a per-contact notification attempt and provider
          result in notification history.
        </p>
        <p>
          A provider acceptance or message ID does not guarantee that a message
          reached a recipient’s inbox. Recipient filtering, spam handling,
          delays, or rejection by another mail system may affect delivery.
        </p>
      </section>

      <section>
        <h2>Authentication and account security</h2>
        <p>
          The backend uses signed JWTs to authenticate requests, and the
          browser stores the sign-in token in local storage. Secure
          contact-response links use signed, expiring tokens associated with an
          alert and contact. Account passwords are bcrypt-hashed. These
          technical measures do not guarantee that an account or transmission
          can never be compromised; protect your sign-in details and devices.
        </p>
      </section>

      <section>
        <h2>Storage and retention</h2>
        <p>
          Account, contact, alert, location-history, notification, and response
          records are stored in the application database hosted through MongoDB
          Atlas. Alert and notification history is retained by the application;
          no automatic retention period is currently specified in the app.
        </p>
        <p>
          You can edit or remove saved emergency contacts in the app. There is
          currently no self-service account deletion feature. To ask about
          account or data removal, contact the person or organization that
          provided you access to this application. Removal requests may require
          manual handling; this policy does not promise a particular deletion
          timeline.
        </p>
      </section>

      <section>
        <h2>Third-party services</h2>
        <p>
          The app depends on third-party services for hosting and operation,
          including Vercel for the frontend, Render for the backend, MongoDB
          Atlas for database hosting, Google for Gmail API email delivery,
          Resend if selected in the server configuration, and browser/device
          location services when you grant permission. Google Maps links open
          an external Google service. Those providers process information
          under their own terms and privacy policies.
        </p>
      </section>

      <section>
        <h2>Your choices and contact</h2>
        <p>
          You can update your profile, manage emergency contacts, and control
          whether your browser grants location permission. Denying location
          access prevents GPS updates, but may not prevent an SOS alert from
          being created. You may stop using the app and sign out.
        </p>
        <p>
          This application does not publish a dedicated privacy-support email
          address or postal address. For questions or account/data removal
          requests, use the support or project-owner contact channel through
          which you received access.
        </p>
      </section>

      <section>
        <h2>Limitations</h2>
        <p>
          No encryption-at-rest or end-to-end encryption guarantee is made by
          this policy. The app’s availability, location accuracy, network
          access, email sending, and third-party services may be interrupted or
          unavailable. Do not rely on this app as your only safety measure or
          as a replacement for local emergency services.
        </p>
      </section>
    </div>
  </article>
);

export default PrivacyPolicy;
