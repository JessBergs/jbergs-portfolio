import DocRedirect from '../components/DocRedirect'

// Old URL of the business booking page, kept so links already shared still
// work. The page now lives at /meeting-with-jess-bergs.
const ChatWithJess = () => (
  <DocRedirect
    title="Meeting with Jess Bergs"
    docUrl="/meeting-with-jess-bergs"
    destinationLabel="the booking page"
  />
)

export default ChatWithJess
