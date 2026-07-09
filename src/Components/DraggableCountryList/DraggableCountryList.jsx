import { Droppable, Draggable } from "@hello-pangea/dnd";
import { IoIosCloseCircle, IoMdMove, IoMdCreate } from "react-icons/io";
import styles from "./DraggableCountryList.module.css";

const DraggableCountryList = ({ countries, removeCountry, openModal }) => {
  return (
    <Droppable droppableId="countries">
      {(provided) => (
        <ul className={styles.countryList} {...provided.droppableProps} ref={provided.innerRef}>
          {countries.map(({ name }, index) => (
            <Draggable key={name} draggableId={name} index={index}>
              {(provided) => (
                <li key={name} ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                  <span className={styles.moveIcon}>
                    <IoMdMove />
                  </span>
                  <span>{name}</span>
                  <span>
                    <IoMdCreate className={styles.editButton} onClick={() => openModal(index)} />
                    <IoIosCloseCircle className={styles.closeButton} onClick={() => removeCountry(name)} />
                  </span>
                </li>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
        </ul>
      )}
    </Droppable>
  );
};

export default DraggableCountryList;
