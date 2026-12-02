import { FC } from 'react'
import styles from '../styles/BrowserView.module.css'
import { AiOutlineClose } from 'react-icons/ai';
import Button from '../components/Button';

interface BrowserViewProps {
    URL: string;
    setShowBrowserView: (change: boolean) => void;
    showBrowserView: boolean;
    width: string;
}

const BrowserView: FC<BrowserViewProps> = ({ width, URL, setShowBrowserView, showBrowserView }) => {
    return (
        < div className={styles.container} style={{ width }} >
            <section>
                <nav className='tabs-navbar'>
                    <ul>
                        <li className="active">react + vite <AiOutlineClose /></li>
                        <li >New tab <AiOutlineClose /></li>
                        <li>New tab <AiOutlineClose /></li>
                    </ul>
                </nav>

                <div className={styles.url_container}>
                    <input type="text" placeholder="Search url here" defaultValue={URL} />
                </div>
            </section>

            <section>
                <iframe src={URL} seamless="seamless" frameBorder="0" ></iframe>
            </section>
        </div >
    )
}

export default BrowserView