import { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import DraggableCountryList from "../DraggableCountryList/DraggableCountryList.jsx";
import Modal from "../Modal/Modal.jsx";
import styles from "./Itinerary.module.css";

const Itinerary = ({ countries, notesByCountry, removeCountry, addNote, handleOnDragEnd }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modal, setModal] = useState(false);

  const showPrevious = () => {
    if (activeIndex > 0) setActiveIndex(activeIndex - 1);
  };

  const showNext = () => {
    if (activeIndex < countries.length - 1) setActiveIndex(activeIndex + 1);
  };

  const openModal = (index) => {
    setActiveIndex(index);
    setModal(true);
  };

  if (countries?.length > 0) {
    const activeCountry = countries[activeIndex];
    return (
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <DraggableCountryList
          countries={countries}
          removeCountry={removeCountry}
          openModal={openModal}
        />
        <Modal
          country={activeCountry}
          notes={notesByCountry[activeCountry?.name] ?? []}
          addNote={(note) => addNote(activeCountry.name, note)}
          modal={modal}
          setModal={setModal}
          showNext={showNext}
          showPrevious={showPrevious}
          disablePrev={activeIndex === 0}
          disableNext={activeIndex === countries.length - 1}
        />
      </DragDropContext>
    );
  }
  return <p className={styles.centerText}>Click the button to generate an itinerary.</p>;
};

export default Itinerary;
