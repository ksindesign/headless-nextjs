import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";

export const TickItem = ({ children }) => {
  return (
    <div className="grid grid-cols-[50px_1fr] gap-3">
      <div className="my-10 text-3xl text-green-500 flex justify-center items-center">
        <div>
          <FontAwesomeIcon icon={faCircleCheck} />
        </div>
      </div>

      <div>{children}</div>
    </div>
  );
};
