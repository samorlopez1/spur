import statusBarImg from '../../assets/status_bar.png';
import './StatusBar.css';

interface StatusBarProps {
    dark?: boolean;
}

export default function StatusBar({ dark = false }: StatusBarProps) {
    return (
        <div className="status-bar">
            <img
                src={statusBarImg}
                alt="status bar"
                className={`status-bar-img${dark ? ' status-bar-img--dark' : ''}`}
            />
        </div>
    );
}
