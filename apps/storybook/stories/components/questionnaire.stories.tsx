import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireItem, QuestionnaireSubmit, QuestionnaireTitle } from "@/components/ui/questionnaire"

const meta = { title: "Chat/Questionnaire" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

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
