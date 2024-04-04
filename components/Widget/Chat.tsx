"use client"
import React from "react"
import businessBot from "public/avatars/business-bot.webp"
import styles from "./Chat.module.css" // Ajuste o caminho conforme necessário
import { MessageType } from "./Types"
import { CloseIcon, SendIcon } from "./sendIcon"

interface classnames {
  container?: string
  chatBox?: string
  chatNav?: string
  navContent?: string
  avatar?: string
  flexAlignCenter?: string
  closeButton?: string
  chatMessages?: string
  userMessage?: string
  botMessage?: string
  messageHeader?: string
  smallAvatar?: string
  messageSender?: string
  messageBubble?: string
  timestamp?: string
  inputArea?: string
  inputField?: string
  sendButton?: string
  sendIcon?: string
  closeIcon?: string
}

interface ChatProps {
  botAvatar?: string
  botName?: string
  messages: MessageType[]
  hideCloseButton?: boolean
  dontAutoScrollToBottomOnOpen?: boolean
  disableSendButton?: boolean
  height?: string
  width?: string
  classnames?: classnames
  placeholder?: string
  containerStyle?: React.CSSProperties
  onScroll?: (event: React.UIEvent<HTMLDivElement>) => void
}

const ChatComponent: React.FC<ChatProps> = ({
  botAvatar,
  botName,
  messages,
  hideCloseButton,
  dontAutoScrollToBottomOnOpen,
  disableSendButton,
  height,
  width,
  classnames,
  placeholder,
  containerStyle,
  onScroll,
}) => {
  const ChatBotName = botName ?? "Bots Channel Support"
  const ChatBotAvatar = botAvatar ?? businessBot.src

  function scrollToBottom() {
    const scroll = document.getElementById("journal-scroll")
    if (scroll) {
      scroll.scrollTo({ top: scroll.scrollHeight, behavior: "smooth" })
    }
  }
  React.useEffect(() => {
    if (dontAutoScrollToBottomOnOpen) return
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    const inputField = document.querySelector("input")
    if (inputField) {
      const message = inputField.value
      if (message.length > 0) {
        const newMessage: MessageType = {
          id: `message-${messages.length}`,
          text: message,
          isUser: true,
          timestamp: new Date().toLocaleTimeString(),
        }
        messages.push(newMessage)
        scrollToBottom()
        inputField.value = ""
      }
      scrollToBottom()
    }
  }

  return (
    <div className={`${styles.chatContainer} ${classnames?.container}`}>
      <div
        className={`${styles.chatBox} ${classnames?.chatBox}`}
        style={{
          width: width ?? "21rem",
          height: height ?? "30rem",
          ...containerStyle,
        }}
      >
        <nav className={`${styles.chatNav} ${classnames?.chatNav}`}>
          <div className={`${styles.navContent} ${classnames?.navContent}`}>
            <img src={ChatBotAvatar} alt="Avatar" className={`${styles.avatar} ${classnames?.avatar}`} />
            <span>{ChatBotName}</span>
          </div>
          <div className={`${styles.flexAlignCenter} ${classnames?.flexAlignCenter}`}>
            {!hideCloseButton && (
              <button className={`${styles.closeButton} ${classnames?.closeButton}`}>
                {<CloseIcon className={`${styles.closeButton} ${classnames?.closeIcon}`} />}
              </button>
            )}
          </div>
        </nav>
        <div className={`${styles.chatMessages} ${classnames?.chatMessages}`} id="journal-scroll" onScroll={onScroll}>
          {messages.map((message) => (
            <div
              key={message.id}
              id={message.id}
              className={`${
                message.isUser
                  ? styles.userMessage + " " + classnames?.userMessage
                  : styles.botMessage + " " + classnames?.botMessage
              }`}
            >
              <div className={styles.messageHeader}>
                {!message.isUser && (
                  <img
                    src={message.isUser ? "/avatars/user-avatar.webp" : ChatBotAvatar}
                    alt="Avatar"
                    className={styles.smallAvatar}
                  />
                )}
                <span className={`${styles.messageSender} ${classnames?.messageSender}`}>
                  {message.isUser ? "You" : ChatBotName}
                </span>
              </div>
              <div className={`${styles.messageBubble} ${classnames?.messageBubble}`}>
                <p>{message.text}</p>
                <span className={`${styles.timestamp} ${classnames?.timestamp}`}>{message.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
        <div className={`${styles.inputArea} ${classnames?.inputArea}`}>
          <input
            type="text"
            className={styles.inputField}
            placeholder={placeholder ?? "Type your message..."}
            disabled={disableSendButton ?? false}
          />
          <button
            onClick={handleSendMessage}
            className={`${styles.sendButton} ${classnames?.sendButton}`}
            disabled={disableSendButton ?? false}
          >
            {<SendIcon className={`${classnames?.sendIcon}`} />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatComponent
