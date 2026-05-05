import statusBarImg from '../../assets/status_bar.png';
import './StatusBar.css';

export default function StatusBar() {
    return (
        <img
            src={statusBarImg}
            alt=""
            className="status-bar-overlay"
            draggable={false}
        />
    );
}
