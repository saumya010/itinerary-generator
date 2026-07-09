import { useState } from "react";
import { IoIosCloseCircle, IoIosArrowDroprightCircle, IoIosArrowDropleftCircle, IoMdAdd } from "react-icons/io";
import styles from "./Modal.module.css";
import Notes from "../Notes/Notes.jsx";

const Modal = ({ country, notes, addNote, modal, setModal, showNext, showPrevious, disablePrev, disableNext }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed.length > 0) {
      addNote(trimmed);
      setInput("");
    }
  };

  if (!modal || !country) return null;

  return (
    <div className={styles.modal}>
      <div className={styles.modalInner}>
        <h3 className={styles.heading}>{country.name}</h3>
        <p>{`Capital city is: ${country.capital}`}</p>
        <form onSubmit={handleSubmit} className={styles.notesForm}>
          <p>Add notes for this country:</p>
          <input
            type="text"
            name="notes"
            id="notes"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
          <IoMdAdd className={styles.addNotes} onClick={handleSubmit} />
        </form>
        <Notes notes={notes} />
        <IoIosCloseCircle title="Close" className={styles.closeButton} onClick={() => setModal(false)} />
        <div className={styles.navigation}>
          <span className={disablePrev ? styles.disabled : ""} title="Show previous country" onClick={showPrevious}>
            <IoIosArrowDropleftCircle /> Previous
          </span>
          <span className={disableNext ? styles.disabled : ""} title="Show next country" onClick={showNext}>
            Next <IoIosArrowDroprightCircle />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Modal;
