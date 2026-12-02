import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireItem, QuestionnaireSubmit, QuestionnaireTitle } from "@/components/ui/questionnaire"

const meta = { title: "Chat/Questionnaire" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { question: "How will the customer pay?", choices: "Cash, Mobile wallet, Card", submit: "Submit" },
  argTypes: { question: { control: "text" }, choices: { control: "text", description: "Comma separated choices" }, submit: { control: "text" } },
  render: ({ question, choices, submit }: PlaygroundArgs) => (
    <Questionnaire className="w-96" key={choices}>
      <QuestionnaireItem name="payment"><QuestionnaireTitle>{question}</QuestionnaireTitle><QuestionnaireChoices>{String(choices).split(",").map((x) => x.trim()).filter(Boolean).map((c) => <QuestionnaireChoice key={c} value={c}>{c}</QuestionnaireChoice>)}</QuestionnaireChoices></QuestionnaireItem>
      <QuestionnaireActions><QuestionnaireSubmit>{submit}</QuestionnaireSubmit></QuestionnaireActions>
    </Questionnaire>
  ),
}

export const Default: Story = {
  render: () => (
    <Questionnaire className="w-96">
      <QuestionnaireItem name="payment">
        <QuestionnaireTitle>How will the customer pay?</QuestionnaireTitle>
        <QuestionnaireChoices><QuestionnaireChoice value="cash">Cash</QuestionnaireChoice><QuestionnaireChoice value="wallet">Mobile wallet</QuestionnaireChoice></QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions><QuestionnaireSubmit>Submit</QuestionnaireSubmit></QuestionnaireActions>
    </Questionnaire>
  ),
}
