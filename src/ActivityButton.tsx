interface ActivityButtonProps {
  label: string;
  onSelect: () => void;
}

function ActivityButton({ label, onSelect }: ActivityButtonProps) {
  return (
    <button onClick={onSelect} style={{ margin: "5px" }}>
      {label}
    </button>
  );
}

export default ActivityButton;
