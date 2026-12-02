import { useState } from "react";
import { FaFile, FaRegFile, FaRegFolder, FaRegFolderOpen } from "react-icons/fa";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import styles from '../styles/Tree.module.css';
import FileIcon from "./FileIcon";

//@ts-ignore
const FileTreeNode = ({ fileName, nodes, onSelect, path, setSelectedFile, addFileToSelectedFiles }) => {
    const isDir = !!nodes;
    const [showNodes, setShowNodes] = useState<boolean>(false)
    return (
        <div onClick={(e) => {
            e.stopPropagation();
            if (isDir) return
            onSelect(path)
            setSelectedFile(fileName)
            addFileToSelectedFiles(fileName)
        }} className={styles.container} >
            <div className={styles.con_div} style={{ borderLeft: isDir ? "none" : "1px solid #666666" }} onClick={() => setShowNodes(!showNodes)}>
                {/* {isDir && <span className="flex"> {isDir && (showNodes ? <IoIosArrowDown /> : <IoIosArrowForward />)}</span>} */}
                <p className="flex">
                    {isDir ? showNodes ? <FaRegFolderOpen style={{ height: "17px", width: "17px" }} /> : <FaRegFolder /> : <FileIcon fileName={fileName} />}
                    {fileName === "/" ? "Online IDE" : fileName}
                </p>
            </div>

            {showNodes ? nodes &&
                <ul style={{ listStyle: "none" }}>
                    {Object.keys(nodes).map((child) => {
                        return <li key={child}>
                            <FileTreeNode setSelectedFile={setSelectedFile} addFileToSelectedFiles={addFileToSelectedFiles} onSelect={onSelect} path={path + "/" + child} fileName={child} nodes={nodes[child]} />
                        </li>
                    })}
                    {/* {
                        path + "/" + child === selectedPath && (createFile || createFolder) ?
                            <li>
                                <div className={styles.container}>
                                    <div className={styles.con_div}>
                                        <FaRegFile style={{ color: "var(--primary-color)", fontSize: "16px", marginRight: "7px" }} /> <input type="text" placeholder="File name" />
                                    </div>
                                </div>
                            </li> : null
                    } */}
                </ul>
                : null}
        </div>
    )
}
const FileTree = ({ tree, onSelect, setSelectedFile, addFileToSelectedFiles }) => {
    return (
        <FileTreeNode setSelectedFile={setSelectedFile} addFileToSelectedFiles={addFileToSelectedFiles} onSelect={onSelect} path={""} fileName={"/"} nodes={tree} />
    )
}


export default FileTree