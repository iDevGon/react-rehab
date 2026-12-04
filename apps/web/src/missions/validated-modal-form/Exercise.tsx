export default function Exercise() {
  return (
    <section aria-labelledby="contacts-title">
      <h2 id="contacts-title">Team Contacts</h2>
      <button type="button">
        Add contact
      </button>

      <ul aria-label="Saved contacts">
        <li>No contacts yet.</li>
      </ul>
    </section>
  );
}
