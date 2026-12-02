import Editor from '@monaco-editor/react';
import { FC, useEffect, useRef, useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { FaPause, FaPlay } from 'react-icons/fa';
import { FiUserPlus } from 'react-icons/fi';
import { MdOutlinePreview } from 'react-icons/md';
import { RiTerminalBoxFill, RiTerminalBoxLine } from 'react-icons/ri';
import { TbLayoutSidebarLeftCollapseFilled, TbLayoutSidebarLeftExpand, TbWorldUpload } from 'react-icons/tb';
import { Socket } from 'socket.io-client';
import Button from '../components/Button';
import FileIcon from '../components/FileIcon';
import BrowserView from '../layouts/BrowserView';
import FolderFileStructure from '../layouts/FolderFileStructure';
import Terminal from '../layouts/Terminal';
import socket from '../socket';
import styles from '../styles/Playground.module.css';

interface PlaygroundProps {
    mainSocket: Socket;
}

const Playground: FC<PlaygroundProps> = ({ mainSocket }) => {

    // const PLAYGROUND_SOCKET_URL = "http:localhost:4100/"
    // const playgroundSocket = useRef<Socket>()
    // useEffect(() => {
    //     const socket = io(PLAYGROUND_SOCKET_URL, { auth: { token: "loggedInUser._id" } })
    //     socket.on("connect", () => console.log("user connected"))
    //     playgroundSocket.current = socket;
    // }, [])

    const codeContainerRef = useRef<any>(null)
    const playgroundRef = useRef<any>(null)
    let startX;
    const [showTerminal, setShowTerminal] = useState<boolean>(true)
    const [selectedFiles, setSelectedFiles] = useState<string[]>([])
    const [showBrowserView, setShowBrowserView] = useState<boolean>(true)
    const [selectedFile, setSelectedFile] = useState<string>("")
    const [fileData, setFileData] = useState<any>("")
    const [showFiles, setShowFiles] = useState<boolean>(true)
    const [isRunning, setIsRunning] = useState<boolean>(false)
    const [filePath, setFilePath] = useState<string>("")
    const [code, setCode] = useState<string>("")
    const [activePaths, setActivePaths] = useState<string[]>([])
    const [codeContainerWidth, setCodeContainerWidth] = useState<number>(50)
    const [isResizeOn, setIsResizeOn] = useState<boolean>(false)


    const addFileToSelectedFiles = (fileName: string) => {
        const isAlreadyExist = selectedFiles.find((file: string) => file == fileName)
        if (isAlreadyExist) return;
        setSelectedFiles((oldFiles) => {
            return [...oldFiles, fileName]
        })
    }
    const removeFileToSelectedFiles = (fileName: string) => {
        setSelectedFiles((oldFiles) => {
            return oldFiles.filter((file: string) => file !== fileName)
        })
    }

    useEffect(() => {
        if (code) {
            const timer = setTimeout(() => {
                socket.emit("file:change", {
                    path: filePath,
                    content: code
                })
            }, 3 * 1000)
            return () => {
                clearTimeout(timer)
            }
        }
    }, [code])

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.ctrlKey && event.key === 's') {
                event.preventDefault();
                if (code) {
                    socket.emit("file:change", {
                        path: filePath,
                        content: code
                    })
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [code]);

    useEffect(() => {
        if (!filePath) return
        const isPathIncluded = activePaths.find((path: string) => path === filePath)
        if (!isPathIncluded) {
            setActivePaths((oldPaths: string[]) => {
                return [...oldPaths, filePath]
            })
        }
        fetchFileContent()
    }, [filePath])

    const fetchFileContent = async () => {
        try {
            const response = await fetch(`http://localhost:4100/files/content?path=${filePath}`,
                { method: "GET", credentials: "include", headers: { "Content-Type": "application/json" } })
            const data = await response.json()
            setCode(data.content)

        } catch (err) {
            console.log(err)
        }

    }

    const handleFileSelect = (file_name: string) => {
        setSelectedFile(file_name)
        const getFilePath = activePaths.find((filePath: string) => filePath.substring(filePath.lastIndexOf("/") + 1) === file_name)
        if (getFilePath) setFilePath(getFilePath)
    }

    const fullForm = {
        'js': 'javascript',
        'ts': 'typescript',
        'py': 'python',
        'rb': 'ruby',
        'php': 'php: hypertext preprocessor',
        'java': 'java',
        'c': 'c',
        'cpp': 'c++',
        'cs': 'c#',
        'swift': 'swift',
        'go': 'go',
        'rs': 'rust',
        'kt': 'kotlin',
        'scala': 'scala',
        'r': 'r',
        'sh': 'shell',
        'pl': 'perl',
        'lua': 'lua',
        'groovy': 'groovy',
        'dart': 'dart',
        'clj': 'clojure',
        'erl': 'erlang',
        'hs': 'haskell',
        'jl': 'julia',
        'el': 'elisp',
        'lisp': 'lisp',
        'ml': 'ocaml',
        'nim': 'nim',
        'cr': 'crystal',
        'fs': 'f#',
        'vb': 'visual basic',
        'vba': 'visual basic for applications',
        'f90': 'fortran',
        'pas': 'pascal',
        'd': 'd',
        'tcl': 'tcl',
        'awk': 'awk',
        'sed': 'sed',
        'sql': 'sql',
        'asm': 'assembly',
        'vhdl': 'vhdl',
        'verilog': 'verilog',
        'mat': 'matlab',
        'm': 'matlab',
        'sas': 'sas',
        'sml': 'standard ml',
        'adl': 'ada',

        'wsdl': 'wsdl',
        'scm': 'scheme',
        'pde': 'processing',
        'ipynb': 'jupyter notebook',
        'fsproj': 'f# project',

        'rake': 'rake',
        'bat': 'batch file',
        'cmd': 'command file',
        'ps1': 'powershell',
        'dts': 'device tree source',
        'ktm': 'kotlin script',
        'kts': 'kotlin script',
        'ktx': 'kotlin script',
        'edn': 'edn',
        'rkt': 'racket',
        'rproj': 'r project',
        'rprofile': 'r profile',
        'rhistory': 'r history',
        'rmd': 'r markdown',
        'toml': 'toml',
        'yaml': 'yaml',
        'yml': 'yaml',
        'html': 'html',
        'xml': 'xml',
        'json': 'json',

        'md': 'markdown',
        'scss': 'sass',
        'sass': 'sass',
        'css': 'css',
        'less': 'less',
        'conf': 'configuration',
        'ini': 'ini',
        'dockerfile': 'docker',
        'jsp': 'jsp',
        'tsx': 'typescript',
        'vue': 'vue',
        'jsx': 'javascript',
        'coffee': 'coffeescript',
        'cljs': 'clojurescript',
        'ex': 'elixir',
        'elm': 'elm',
        'f': 'fortran',
        'adb': 'ada',
        'vhd': 'vhdl',
        'sv': 'systemverilog',
        'vbs': 'vbscript',
        'tsql': 'transact-sql',

        'mli': 'ocaml interface',
        'lean': 'lean',
        'zig': 'zig',

        'lock': 'lockfile',
        'gemspec': 'rubygems',
        'podspec': 'cocoapods',
        'plist': 'property list',
        'pyproj': 'python project',
        'sln': 'visual studio solution',
        'vcxproj': 'visual studio project',
        'csproj': 'c# project',
        'nuspec': 'nuget specification',
        'props': 'msbuild props',
        'targets': 'msbuild targets',
        'gradle': 'gradle',
        'mk': 'makefile',
        'cmake': 'cmake',
        'ninja': 'ninja',
        'gitignore': 'git ignore',
        'editorconfig': 'editorconfig',
        'prettierrc': 'prettier',
        'eslintrc': 'eslint',
        'babelrc': 'babel',
        'webpack': 'webpack',
        'gulpfile': 'gulp',
        'composer': 'composer',
        'vagrantfile': 'vagrant',
        'circleci': 'circleci',
        'travis': 'travis ci',
        'appveyor': 'appveyor',
        'gitlabci': 'gitlab ci',
        'jenkins': 'jenkins',

        'heroku': 'heroku',
        'firebase': 'firebase',
        'gatsby': 'gatsby',
        'hugo': 'hugo',
        'jekyll': 'jekyll',
        'hexo': 'hexo',
        'eleventy': 'eleventy',
        'sapper': 'sapper',
        'svelte': 'svelte',
        'next': 'next.js',
        'nuxt': 'nuxt.js',

        'angular': 'angular',
        'react': 'react',
        'preact': 'preact',
        'inferno': 'inferno',
        'ember': 'ember',
        'backbone': 'backbone',
        'mithril': 'mithril',
        'riot': 'riot.js',
        'knockout': 'knockout',
        'alpine': 'alpine.js',
        'stimulus': 'stimulus',
        'tailwind': 'tailwind css',
        'bootstrap': 'bootstrap',
        'foundation': 'foundation',
        'bulma': 'bulma',
        'semantic': 'semantic ui',
        'uikit': 'uikit',
        'materialize': 'materialize',
        'pure': 'purecss',
        'postcss': 'postcss',
        'stylelint': 'stylelint',
        'eslint': 'eslint',
        'jshint': 'jshint',
        'tslint': 'tslint',
        'flow': 'flow',
        'jest': 'jest',
        'mocha': 'mocha',
        'chai': 'chai',
        'ava': 'ava',
        'jasmine': 'jasmine',
        'tape': 'tape',
        'qunit': 'qunit',
        'sinon': 'sinon',
        'karma': 'karma',
        'cypress': 'cypress',
        'nightwatch': 'nightwatch',
        'puppeteer': 'puppeteer',
        'selenium': 'selenium',
        'protractor': 'protractor',
        'testcafe': 'testcafe',
        'webdriver': 'webdriver',
        'codeceptjs': 'codeceptjs',
        'browserstack': 'browserstack',
        'saucelabs': 'sauce labs',
        'browsersync': 'browsersync',
        'http-server': 'http-server',
        'phantomjs': 'phantomjs',
        'nightmare': 'nightmare',
        'zombie': 'zombie.js',
        'codecept': 'codecept',
        'serenity': 'serenity',
        'behat': 'behat',
        'phpspec': 'phpspec',
        'phpunit': 'phpunit',
        'codeception': 'codeception',
        'kahlan': 'kahlan',
        'mockery': 'mockery',
        'codecov': 'codecov',
        'cjs': 'javascript'
    }

    const handleResize = (e) => {

        if (!isResizeOn) return;
        const currentX = e.pageX - playgroundRef.current.offsetLeft;
        const parentWidth = playgroundRef.current.clientWidth;
        const newPercentage = (currentX / parentWidth) * 100;
        setCodeContainerWidth(newPercentage)
        if (newPercentage > 70) {
            setShowBrowserView(false)
            codeContainerRef.current.style.width = `100%`
        } else if (newPercentage < 30) {
            setCodeContainerWidth(0)
            codeContainerRef.current.style.width = `0%`
        } else {
            setShowBrowserView(true)
            codeContainerRef.current.style.width = `${newPercentage}%`
        }

    }

    const handleMouseUp = () => {
        setIsResizeOn(false)
    }

    const handleMouseDown = (e) => {
        setIsResizeOn(true)
        startX = e.pageX - playgroundRef.current.offsetLeft

    }

    return (
        <>
            <nav className={styles.playground_nav}>
                <div className={styles.seprator}>
                    <Button onClick={() => setShowFiles(!showFiles)} >{showFiles ? <TbLayoutSidebarLeftCollapseFilled /> : <TbLayoutSidebarLeftExpand />}</Button>
                    <Button onClick={() => setShowTerminal(!showTerminal)}>{showTerminal ? <RiTerminalBoxFill style={{ marginRight: "5px" }} /> : <RiTerminalBoxLine style={{ marginRight: "5px" }} />} Terminal</Button>
                    <Button onClick={() => {
                        setShowBrowserView(!showBrowserView);
                        if (showBrowserView) {
                            setCodeContainerWidth(100)
                            codeContainerRef.current.style.width = "100%"
                        } else {
                            setCodeContainerWidth(50)
                            codeContainerRef.current.style.width = "50%"
                        }
                    }}><MdOutlinePreview style={{ marginRight: "7px" }} /> Preview</Button>
                </div>

                <Button style={{ padding: "7px 10px", marginLeft: "0px" }} onClick={() => setIsRunning(!isRunning)} >{isRunning ? <FaPause style={{ marginRight: "10px" }} /> : <FaPlay style={{ marginRight: "10px" }} />} {isRunning ? "Pause" : "Run"}</Button>

                <div className={styles.seprator}>
                    <Button><FiUserPlus style={{ marginRight: "7px", fontSize: "21px" }} /> Invite</Button>
                    <Button><TbWorldUpload style={{ marginRight: "7px", fontSize: "21px" }} /> Deploy</Button>
                </div>
            </nav>

            <div className={styles.container}>
                {showFiles && <FolderFileStructure setFilePath={setFilePath} setSelectedFile={setSelectedFile} addFileToSelectedFiles={addFileToSelectedFiles} removeFileToSelectedFiles={removeFileToSelectedFiles} />}
                <div className={styles.playground_components} ref={playgroundRef} onMouseUp={handleMouseUp} onMouseMove={handleResize}>
                    {isResizeOn && <div className={styles.resize_action}></div>}
                    <section className={styles.ccc} ref={codeContainerRef}>
                        <nav className='tabs-navbar'>
                            <ul>
                                {selectedFiles.map((file: string) => {
                                    return <li onClick={() => handleFileSelect(file)} key={file} className={file === selectedFile ? "active" : ""}><FileIcon fileName={file} /> {file} <AiOutlineClose onClick={() => removeFileToSelectedFiles(file)} /></li>
                                })}
                            </ul>
                        </nav>
                        {filePath && <p className={styles.path}>{filePath.replaceAll("/", " > ")}</p>}
                        <div className={styles.editor}>
                            <Editor width={"auto"} height={"100%"} defaultLanguage="javascript" language={`${fullForm[selectedFile.substring(selectedFile.lastIndexOf(".") + 1)]}`}
                                defaultValue="// some comment" value={code} onChange={(e) => setCode(e)} theme="vs-dark" options={{ fontSize: 17 }} />
                        </div>
                    </section>
                    <button className={`button ${isResizeOn && "resize-active"}`} id='resize-btn' onMouseDown={handleMouseDown}></button>
                    {showTerminal && <Terminal showTerminal={showTerminal} setShowTerminal={setShowTerminal} />}
                    {showBrowserView && <BrowserView width={`${100 - codeContainerWidth}%`}
                        URL='http://localhost:8000/' showBrowserView={showBrowserView} setShowBrowserView={setShowBrowserView} />}
                </div>
            </div>
        </>
    )
}

export default Playground