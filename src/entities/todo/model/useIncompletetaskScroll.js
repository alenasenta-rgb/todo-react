import { useRef } from "react"

const useIncompletetaskScroll = (tasks) => {
    const firstIncompleteTaskRef = useRef(null)
    const firstIncompleteTaskId = tasks.find(({ isDone }) => !isDone)?.id

    return {
        firstIncompleteTaskRef,
        firstIncompleteTaskId,
    }
}

export default useIncompletetaskScroll