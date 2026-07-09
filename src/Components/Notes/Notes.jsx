import styles from "./Notes.module.css";

const Notes = ({ notes }) => {
  if (!notes || notes.length === 0) return null;

  return (
    <>
      <h3>Notes:</h3>
      <ul className={styles.notesList}>
        {notes.map((note, index) => (
          <li key={`${index}-${note}`}>{note}</li>
        ))}
      </ul>
    </>
  );
};

export default Notes;
