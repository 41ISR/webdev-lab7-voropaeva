const Feed = ({title = "Сообщения"}) => {
    return (
        <>
        <div className="messages-section">
            <h2 className="section-title">{title}</h2>
            <div className="message-grid"></div>
        </div>
        </>
    )
}

export default Feed
