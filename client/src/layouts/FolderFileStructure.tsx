import { FC, useEffect, useState } from 'react'
import styles from '../styles/FolderFileStructure.module.css'
import FileTree from '../components/Tree';
import { VscNewFile, VscNewFolder } from 'react-icons/vsc';
import socket from '../socket';

interface FolderFileStructureProps {
    addFileToSelectedFiles: (fileName: string) => void;
    removeFileToSelectedFiles: (fileName: string) => void;
    setSelectedFile: (data: any) => void;
    setFilePath: (path: string) => void;
}

const FolderFileStructure: FC<FolderFileStructureProps> = ({ setSelectedFile, addFileToSelectedFiles, removeFileToSelectedFiles, setFilePath }) => {

    useEffect(() => {
        fetchFoldersAndFile()

        socket.on("file:refreash", () => {
            fetchFoldersAndFile()
        })
    }, [])


    const [fileTree, setFileTree] = useState({})
    const [createFile, setCreateFile] = useState<boolean>(false)
    const [createFolder, setCreateFolder] = useState<boolean>(false)
    const [name, setName] = useState<string>("")

    const fetchFoldersAndFile = async () => {
        try {
            const response = await fetch("http://localhost:4100/files",
                { method: "GET", credentials: "include", headers: { "Content-Type": "application/json" } })
            const data = await response.json()
            setFileTree(data.tree)
            console.log(data)
        } catch (err) {
            console.log(err)
        }
    }


    return (
        <div className={styles.container}>
            <nav>
                <p>Files</p>
                <ul>
                    <li><VscNewFile onClick={() => setCreateFile(!createFile)} /></li>
                    <li><VscNewFolder onClick={() => setCreateFolder(!createFolder)} /></li>
                </ul>
            </nav>
            <FileTree setSelectedFile={setSelectedFile} addFileToSelectedFiles={addFileToSelectedFiles} onSelect={(path: string) => setFilePath(path)} tree={fileTree} />
        </div>
    )
}

export default FolderFileStructure