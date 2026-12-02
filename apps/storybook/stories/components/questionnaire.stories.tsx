import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireItem, QuestionnaireSubmit, QuestionnaireTitle } from "@/components/ui/questionnaire"

const meta = {
  title: "Chat/Questionnaire",
  component: Questionnaire,
  tags: ["autodocs"],
} satisfies Meta<typeof Questionnaire>
export default meta

type Story = StoryObj<ComponentProps<typeof Questionnaire>>


export const Default: Story = {
  render: (args) => (
    <Questionnaire {...args} className="w-96">
          <QuestionnaireItem name="payment">
            <QuestionnaireTitle>How will the customer pay?</QuestionnaireTitle>
            <QuestionnaireChoices><QuestionnaireChoice value="cash">Cash</QuestionnaireChoice><QuestionnaireChoice value="wallet">Mobile wallet</QuestionnaireChoice></QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions><QuestionnaireSubmit>Submit</QuestionnaireSubmit></QuestionnaireActions>
        </Questionnaire>
  ),
}
