type FormButtonProps = {
  label: string;
  onClick: () => void;
  disabled: boolean;
};

export const FormButton: React.FC<FormButtonProps> = ({
  disabled = false,
  label,
  onClick,
}) => {
  return (
    <button
      className="form-button"
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};
