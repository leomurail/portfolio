//components
import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";

//const
import { softSkills, classNames } from "../constants";

interface props {
  allStates: {
    hover: boolean;
    click: boolean;
  }[];
  setAllStates: React.Dispatch<
    React.SetStateAction<
      {
        hover: boolean;
        click: boolean;
      }[]
    >
  >;
  selected: React.RefObject<number | null>;
  oneIsShown: React.RefObject<boolean>;
}

export default function TotemsOverlay({
  allStates,
  setAllStates,
  selected,
  oneIsShown,
}: props) {
  const btnsEl = allStates.map((param, index) => {
    const btnOpac = param.hover ? "" : "no-opac";

    return (
      <li
        className={classNames[index]}
        onMouseOver={() => {
          setAllStates((prev) =>
            prev.map((item, i) =>
              i == index ? { ...item, hover: true } : item,
            ),
          );
        }}
        onMouseOut={() => {
          setAllStates((prev) =>
            prev.map((item, i) =>
              i == index ? { ...item, hover: false } : item,
            ),
          );
        }}
        onClick={() => {
          selected.current = index;
          oneIsShown.current = true;
          setAllStates((prev) =>
            prev.map((item, i) =>
              i == index ? { ...item, click: true } : item,
            ),
          );
        }}
        key={index}
      >
        <Btn className={btnOpac}>
          <Icon picked="eye" />
        </Btn>
      </li>
    );
  });

  const selectedIdx = selected.current;
  const activeState =
    selectedIdx !== null ? allStates[selectedIdx] : undefined;
  const activeSkill =
    selectedIdx !== null ? softSkills[selectedIdx] : undefined;
  const isOverlayOpen = Boolean(activeState?.click && activeSkill);

  return (
    <div className="overlay">
      <ul className={`btns ${isOverlayOpen ? "display-none" : ""}`}>
        {btnsEl}
      </ul>
      <div
        className={`data-overlay desktop ${isOverlayOpen ? "" : "display-none"}`}
      >
        {isOverlayOpen && activeSkill && selectedIdx !== null && (
          <>
            <Icon
              picked="cross-menu"
              size={25}
              onClick={() => {
                setAllStates((prev) =>
                  prev.map((item, i) =>
                    i === selectedIdx ? { ...item, click: false } : item,
                  ),
                );
                oneIsShown.current = false;
              }}
            />
            <div className="content">
              <h2>{activeSkill.title}</h2>
              <p>{activeSkill.desc}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
