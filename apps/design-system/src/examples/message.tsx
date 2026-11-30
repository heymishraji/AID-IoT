import { Bubble, BubbleContent, Message, MessageContent, MessageGroup, MessageHeader } from '@aid/ui-react';

export const meta = { title: 'Message and bubble', group: 'Data display', description: 'A conversation, such as a support chat. The reply from the person sits on the right.' };

export function Default() {
  return (
    <MessageGroup className="w-full max-w-md">
      <Message>
        <MessageContent>
          <MessageHeader>AID support</MessageHeader>
          <Bubble variant="muted"><BubbleContent>Which controller is on Furnace 2?</BubbleContent></Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble><BubbleContent>A Selec PID500, on RS-485.</BubbleContent></Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
