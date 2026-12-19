import { ThemeProvider } from "./index.tsx";
import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * `ThemeProvider` подключает общие стили темы из `theme.css` и рендерит дочерние элементы без дополнительной DOM-обёртки.
 *
 * Шрифт доступен через `font-family: "San Francisco", sans-serif`. Начертание выбирается через `font-weight` и `font-style`.
 *
 * ### Использование
 *
 * Оберните приложение в `ThemeProvider` один раз в точке входа. Всё дерево приложения передаётся провайдеру через `children`.
 */
const meta: Meta<typeof ThemeProvider> = {
  component: ThemeProvider,
  title: "Providers/ThemeProvider",
};

export default meta;

type Story = StoryObj<typeof ThemeProvider>;

export const Default: Story = {
  args: {
    children: (
      <div>
        <p style={{ fontFamily: '"San Francisco", sans-serif' }}>
          Обычное начертание
        </p>
        <p
          style={{ fontFamily: '"San Francisco", sans-serif', fontWeight: 700 }}
        >
          Полужирное начертание
        </p>
        <p
          style={{
            fontFamily: '"San Francisco", sans-serif',
            fontStyle: "italic",
          }}
        >
          Курсивное начертание
        </p>
      </div>
    ),
  },
};
