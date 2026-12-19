import { Typography } from "./index.tsx";
import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * `Typography` применяет типографический стиль к тексту. Выберите HTML-элемент
 * через `tag`, а оформление текста через `variant`. По умолчанию компонент
 * рендерит `div` со стилем `body-1`.
 *
 * - `children` — содержимое элемента.
 * - `tag` — `p`, `span`, `h1`–`h6`, `q`, `blockquote`, `time`, `label`, `legend` или `div`.
 *   Для заголовка выберите уровень по структуре страницы.
 * - `variant` — типографический стиль. Доступны `title-1`–`title-6`,
 *   `headline-1`–`headline-2`, `body-1`–`body-2`, `callout-1`–`callout-2`,
 *   `footnote-1`–`footnote-2` и `caption-1`–`caption-4`.
 *
 * ### Примеры
 *
 * ```tsx
 * <Typography tag="h2" variant="title-1">Последние публикации</Typography>
 * <Typography tag="p" variant="body-2">Здесь появятся новые фотографии.</Typography>
 * <Typography tag="time" dateTime="2026-12-19" variant="caption-2">
 *   19 декабря
 * </Typography>
 * ```
 */

const meta: Meta<typeof Typography> = {
  component: Typography,
  title: "Atoms/Typography",
};

export default meta;

type Story = StoryObj<typeof Typography>;

export const Default: Story = {
  args: {
    children: "Typography",
  },
};
