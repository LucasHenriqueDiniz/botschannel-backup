import Button from "./Button"

// Aqui você define o componente e o título que aparecerá na barra lateral do Storybook
export default {
  title: "Example/Button",
  component: Button,
}

// Aqui você define uma "story" para o botão padrão
export const Primary = () => <Button>Button</Button>
export const Secondary = () => (
  <Button
    buttonProps={{
      variant: "solid",
    }}
  >
    Button
  </Button>
)
