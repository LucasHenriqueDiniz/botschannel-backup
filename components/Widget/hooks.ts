import { MessageType } from "./Types"

export function useGetVisibleMessages(): () => MessageType[] {
  return () => {
    const messagesContainer = document.getElementById("journal-scroll")
    console.log(messagesContainer)
    if (messagesContainer) {
      const containerRect = messagesContainer.getBoundingClientRect()
      const visibleMessages: MessageType[] = []

      Array.from(messagesContainer.children).forEach((child: Element) => {
        const childRect = child.getBoundingClientRect()

        // Verifica se o topo ou o fundo da mensagem estão dentro da área visível
        if (
          (childRect.top >= containerRect.top && childRect.top <= containerRect.bottom) ||
          (childRect.bottom >= containerRect.top && childRect.bottom <= containerRect.bottom)
        ) {
          visibleMessages.push(child as unknown as MessageType)
        }
      })
      console.log(visibleMessages, "visibleMessages")
      return visibleMessages
    }

    return []
  }
}

export function useScrollToMessage(): (messageId: string) => void {
  const containerId = "journal-scroll"

  return (messageId: string) => {
    const messagesContainer = document.getElementById(containerId)
    if (messagesContainer) {
      const messageElement = document.getElementById(messageId)
      if (messageElement) {
        messagesContainer.scrollTo({
          top: messageElement.offsetTop - messagesContainer.offsetTop,
          behavior: "smooth",
        })
      }
    }
  }
}
