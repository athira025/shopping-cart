import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Paper,
  TextField,
  Typography
} from "@mui/material";

const MESSAGE_STORAGE_KEY = "shopping-cart-support-messages";

const isStoredMessage = message =>
  message !== null &&
  typeof message === "object" &&
  typeof message.id === "string" &&
  typeof message.text === "string" &&
  Number.isFinite(Date.parse(message.sentAt));

const loadMessages = () => {
  let storedMessages;

  try {
    storedMessages = localStorage.getItem(MESSAGE_STORAGE_KEY);
  } catch (error) {
    console.error("Unable to read support messages from local storage.", error);
    return [];
  }

  if (storedMessages === null) return [];

  let messages;
  try {
    messages = JSON.parse(storedMessages);
  } catch (error) {
    console.error("Unable to parse support messages from local storage.", error);
    return [];
  }

  if (!Array.isArray(messages) || !messages.every(isStoredMessage)) {
    console.error("Ignoring invalid support messages in local storage.");
    return [];
  }

  return messages;
};

const Messages = () => {
  const [messages, setMessages] = useState(loadMessages);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error("Unable to save support messages to local storage.", error);
    }
  }, [messages]);

  const handleSubmit = event => {
    event.preventDefault();
    const text = draft.trim();

    if (!text) return;

    setMessages(previousMessages => [
      ...previousMessages,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        text,
        sentAt: new Date().toISOString()
      }
    ]);
    setDraft("");
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Messages
      </Typography>

      <Paper sx={{ maxWidth: 760, overflow: "hidden" }}>
        <Box sx={{ p: 2, borderBottom: "1px solid", borderColor: "divider" }}>
          <Typography variant="h6" fontWeight="bold">
            Customer Support
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Send a message to the Shopping Cart support team.
          </Typography>
        </Box>

        <Box
          aria-live="polite"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            p: 2,
            minHeight: 280,
            maxHeight: 480,
            overflowY: "auto"
          }}
        >
          <Box sx={{ alignSelf: "flex-start", maxWidth: "85%" }}>
            <Paper
              elevation={0}
              sx={{ p: 1.5, bgcolor: "action.hover", borderRadius: 2 }}
            >
              <Typography>
                Hi! Welcome to Shopping Cart support. How can we help?
              </Typography>
            </Paper>
            <Typography variant="caption" color="text.secondary">
              Support
            </Typography>
          </Box>

          {messages.map(message => (
            <Box
              key={message.id}
              sx={{ alignSelf: "flex-end", maxWidth: "85%" }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 1.5,
                  bgcolor: "success.main",
                  color: "success.contrastText",
                  borderRadius: 2
                }}
              >
                <Typography sx={{ whiteSpace: "pre-wrap" }}>
                  {message.text}
                </Typography>
              </Paper>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", textAlign: "right" }}
              >
                You · {new Date(message.sentAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                })}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            gap: 1,
            p: 2,
            borderTop: "1px solid",
            borderColor: "divider"
          }}
        >
          <TextField
            fullWidth
            size="small"
            label="Your message"
            value={draft}
            onChange={event => setDraft(event.target.value)}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={!draft.trim()}
          >
            Send
          </Button>
        </Box>
      </Paper>

      <Alert severity="info" sx={{ maxWidth: 760, mt: 2 }}>
        Demo chat: messages are saved in this browser. Live support replies
        require a connected support service.
      </Alert>
    </Box>
  );
};

export default Messages;
