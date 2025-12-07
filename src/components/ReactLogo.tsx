import reactLogo from '../assets/react.svg'
export const ReactLogo = () => {
    return (
        <img
            src={reactLogo}
            alt="React Logo"
            style={{
                background: 'white',
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                width: '20px'
            }}
        />
    )
}
