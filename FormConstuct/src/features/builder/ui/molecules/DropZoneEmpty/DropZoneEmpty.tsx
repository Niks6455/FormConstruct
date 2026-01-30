import { Placeholder } from "../../../../../shared/ui";

const DEFAULT_MESSAGE = "Drag fields here or drop to add";

type DropZoneEmptyProps = {
  message?: string;
};

export function DropZoneEmpty({ message = DEFAULT_MESSAGE }: DropZoneEmptyProps) {
  return <Placeholder>{message}</Placeholder>;
}
