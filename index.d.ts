type ChatTurn = {
  id: string;
  prompt: string;
  answer: string;
};

type GenerateImage = {
  url: string;
  prompt: string;
};

type Workspace = {
  turns: ChatTurn[];
  pending: boolean;
  image: GenerateImage | null;
  send: (prompt: string) => Promise<boolean>;
};
