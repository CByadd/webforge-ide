import { FC, useEffect, useRef, useState } from 'react'
import styles from '../styles/Terminal.module.css'
import { AiOutlineClose } from 'react-icons/ai'
import Button from '../components/Button'
// import { Terminal as XTerminal } from '@xterm/xterm'
import '@xterm/xterm/css/xterm.css'
import socket from '../socket'
//@ts-ignore
import TerminalUI from 'react-terminal-ui';
import { ColorMode, TerminalOutput } from 'react-terminal-ui'

interface TerminalProps {
    setShowTerminal: (change: boolean) => void;
    showTerminal: boolean;
}

//@ts-ignore
const Terminal: FC<TerminalProps> = ({ setShowTerminal, showTerminal }) => {

    const [terminalLineData, setTerminalLineData] = useState([
        <TerminalOutput>Welcome to the React Terminal UI Demo!</TerminalOutput>
    ]);

    const handleInput = (input) => {
        console.log(input)
        socket.emit("terminal:write", input);
    }


    useEffect(() => {
        socket.on("terminal:output", (output) => {
            setTerminalLineData([
                ...terminalLineData,
                <TerminalOutput key={terminalLineData.length}>
                    {output}
                </TerminalOutput>
            ]);
        })
    }, [])
    // const terminalRef = useRef<any>(null)
    // const oneTimeLoad = useRef<boolean>(false)
    // useEffect(() => {
    //     if (oneTimeLoad.current) return;
    //     oneTimeLoad.current = true;
    //     const term = new XTerminal({
    //         cursorBlink: true,
    //         scrollback: 1000,
    //         tabStopWidth: 4,
    //     })

    //     term.open(terminalRef.current)

    //     term.onData((data) => {

    //         // if (data === "\r") {
    //         // socket.emit("terminal:write", data);
    //         term.write(data)
    //         // }
    //     });


    //     socket.on("terminal:output", data => {
    //         term.write(data)
    //     })


    // }, [])
    return (
        <div className={styles.container}>
            {/* <div className={styles.header} ><span>Terminal</span>  <Button onClick={() => setShowTerminal(!showTerminal)} style={{ background: "none", color: "var(--primary-color)", fontSize: "20px" }}><AiOutlineClose /></Button></div> */}
            {/* <div className={styles.terminal} ref={></div> */}
            {/* <div className={styles.terminal}> */}
            <div className="container">
                <TerminalUI name='Shell' height='200px' colorMode={ColorMode.Dark} onInput={handleInput}>
                    {terminalLineData}
                </TerminalUI>
            </div>
            {/* </div> */}
        </div>
    )
}

export default Terminal