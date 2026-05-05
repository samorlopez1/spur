import keyboardImg from '../../assets/Keyboard.png';
import { useKeyboard } from '../../context/KeyboardContext';
import './SimulatedKeyboard.css';

export default function SimulatedKeyboard() {
    const { isOpen } = useKeyboard();

    return (
        <div className={`simulated-keyboard${isOpen ? ' simulated-keyboard--open' : ''}`}>
            <img src={keyboardImg} alt="" className="simulated-keyboard__img" draggable={false} />
        </div>
    );
}
